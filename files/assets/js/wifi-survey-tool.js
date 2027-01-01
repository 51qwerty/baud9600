'use strict';

/**
 * WiFi Survey Tool - Active Site Survey Implementation
 * Allows users to record actual WiFi measurements and visualize coverage
 * using Inverse Distance Weighting (IDW) interpolation
 */

const WiFiSurveyTool = {
    canvas: null,
    ctx: null,
    walk: null, // the walking survey, from tools/wifi-walk-survey.js
    rulerTop: null,
    rulerLeft: null,
    rulerRight: null,
    rulerBottom: null,

    state: {
        floorPlan: {
            image: null,
            filename: null,
            scale: 1.0,
            offset: { x: 0, y: 0 }
        },
        calibration: {
            isCalibrating: false,
            point1: null,
            point2: null,
            knownDistance: null,
            unit: 'feet',
            pixelsPerUnit: null
        },
        surveyPoints: [],
        pendingPoint: null, // Point being added via modal
        selectedPoint: null,
        simulation: {
            showHeatmap: false,
            gridResolution: 20,
            idwPower: 2,
            heatmapData: null
        },
        viewport: {
            scale: 1.0,
            offsetX: 0,
            offsetY: 0,
            minScale: 0.1,
            maxScale: 10.0,
            isPanning: false,
            panStartX: 0,
            panStartY: 0
        },
        mouse: {
            isDown: false,
            isDragging: false,
            downX: 0,
            downY: 0,
            downTime: 0,
            dragThreshold: 5  // pixels before drag is recognized
        },
        modal: {
            isOpen: false,
            selectedOS: 'osx',
            parsedData: null,
            selectedSSID: null,
            allNetworks: [] // For Windows multi-SSID support
        }
    },

    // ========== RF DATA PARSERS ==========

    /**
     * Parse macOS wdutil info output
     * Required fields: RSSI, Noise, Channel, Country Code
     * IMPORTANT: Only parses data from the WIFI section to avoid
     * picking up RSSI values from BLUETOOTH or other sections
     */
    parseOSXData(rawData) {
        const result = {
            os: 'osx',
            required: {},
            metadata: {},
            valid: false
        };

        const lines = rawData.split('\n');

        // Section tracking - only parse data from WIFI section
        let currentSection = null;
        const sectionHeaders = ['NETWORK', 'WIFI', 'BLUETOOTH', 'AWDL', 'POWER', 'WIFI FAULTS', 'WIFI RECOVERIES', 'WIFI LINK TESTS'];

        for (const line of lines) {
            const trimmed = line.trim();

            // Skip empty lines and dash-only lines (section separators)
            // Match various Unicode dash characters used by wdutil
            if (!trimmed || /^[\u2500-\u257F\u2014\u2015\u2212-]+$/.test(trimmed)) {
                continue;
            }

            // Check if this line is a section header (MUST be ONLY the header text, not a data line)
            // Section headers in wdutil are standalone lines like "WIFI" or "BLUETOOTH"
            // They do NOT contain colons (which data lines do)
            const upperTrimmed = trimmed.toUpperCase();
            if (trimmed.indexOf(':') === -1) {
                for (const header of sectionHeaders) {
                    if (upperTrimmed === header) {
                        currentSection = header;
                        break;
                    }
                }
            }

            // Only parse data when we're in the WIFI section
            if (currentSection !== 'WIFI') {
                continue;
            }

            // Parse key: value pairs
            const colonIndex = trimmed.indexOf(':');
            if (colonIndex === -1) continue;

            const key = trimmed.substring(0, colonIndex).trim();
            const value = trimmed.substring(colonIndex + 1).trim();

            // Required fields (WiFi specific)
            if (key === 'RSSI') {
                const match = value.match(/-?\d+/);
                if (match) {
                    result.required.rssi = parseInt(match[0]);
                    result.required.signalDbm = result.required.rssi;
                }
            } else if (key === 'Noise') {
                const match = value.match(/-?\d+/);
                if (match) {
                    result.required.noise = parseInt(match[0]);
                }
            } else if (key === 'Channel') {
                result.required.channel = value;
                // Parse channel format: "5g36/80" -> band=5, channel=36, width=80
                const channelMatch = value.match(/(\d+)g(\d+)\/(\d+)/);
                if (channelMatch) {
                    result.required.band = channelMatch[1] + ' GHz';
                    result.required.channelNumber = parseInt(channelMatch[2]);
                    result.required.channelWidth = channelMatch[3] + ' MHz';
                } else {
                    // Try simpler format
                    const simpleMatch = value.match(/(\d+)/);
                    if (simpleMatch) {
                        result.required.channelNumber = parseInt(simpleMatch[1]);
                    }
                }
            } else if (key === 'Country Code') {
                result.required.countryCode = value;
            }
            // Metadata fields (WiFi specific)
            else if (key === 'SSID') {
                result.metadata.ssid = value;
            } else if (key === 'BSSID') {
                result.metadata.bssid = value;
            } else if (key === 'Tx Rate') {
                result.metadata.txRate = value;
            } else if (key === 'Security') {
                result.metadata.security = value;
            } else if (key === 'PHY Mode') {
                result.metadata.phyMode = value;
            } else if (key === 'MCS Index') {
                result.metadata.mcsIndex = value;
            } else if (key === 'Guard Interval') {
                result.metadata.guardInterval = value;
            } else if (key === 'NSS') {
                result.metadata.nss = value;
            } else if (key === 'Interface Name') {
                result.metadata.interfaceName = value;
            } else if (key === 'MAC Address') {
                result.metadata.macAddress = value;
            } else if (key === 'CCA') {
                result.metadata.cca = value;
            } else if (key === 'Op Mode') {
                result.metadata.opMode = value;
            } else if (key === 'Power') {
                result.metadata.power = value;
            }
        }

        // Validate required fields
        result.valid = (
            result.required.rssi !== undefined &&
            result.required.noise !== undefined &&
            result.required.channel !== undefined
        );

        // Calculate SNR if we have both RSSI and Noise
        if (result.required.rssi !== undefined && result.required.noise !== undefined) {
            result.required.snr = result.required.rssi - result.required.noise;
        }

        return result;
    },

    /**
     * Parse Windows netsh wlan show networks output
     * Required fields: Signal, Basic rates, Supported Rates, SSID
     * Returns array of networks when multiple SSIDs found
     */
    parseWindowsData(rawData) {
        const networks = [];
        const lines = rawData.split('\n');

        let currentNetwork = null;
        let currentBSSID = null;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const trimmed = line.trim();

            // Detect new SSID
            const ssidMatch = trimmed.match(/^SSID\s+\d+\s*:\s*(.+)$/);
            if (ssidMatch) {
                if (currentNetwork && currentNetwork.valid) {
                    networks.push(currentNetwork);
                }
                currentNetwork = {
                    os: 'windows',
                    required: {
                        ssid: ssidMatch[1].trim()
                    },
                    metadata: {},
                    valid: false
                };
                currentBSSID = null;
                continue;
            }

            if (!currentNetwork) continue;

            // Parse network properties
            const colonIndex = trimmed.indexOf(':');
            if (colonIndex === -1) continue;

            const key = trimmed.substring(0, colonIndex).trim().toLowerCase();
            const value = trimmed.substring(colonIndex + 1).trim();

            if (key === 'network type') {
                currentNetwork.metadata.networkType = value;
            } else if (key === 'authentication') {
                currentNetwork.metadata.authentication = value;
            } else if (key === 'encryption') {
                currentNetwork.metadata.encryption = value;
            } else if (key.startsWith('bssid')) {
                currentBSSID = value;
                currentNetwork.metadata.bssid = value;
            } else if (key === 'signal') {
                // Signal is in percentage, convert to dBm
                const percentMatch = value.match(/(\d+)/);
                if (percentMatch) {
                    const percent = parseInt(percentMatch[1]);
                    currentNetwork.required.signalPercent = percent;
                    // Convert percentage to approximate dBm
                    // Formula: dBm = (quality / 2) - 100
                    currentNetwork.required.signalDbm = Math.round((percent / 2) - 100);
                }
            } else if (key === 'radio type') {
                currentNetwork.metadata.radioType = value;
            } else if (key === 'channel') {
                const channelMatch = value.match(/(\d+)/);
                if (channelMatch) {
                    currentNetwork.required.channel = parseInt(channelMatch[1]);
                }
            } else if (key === 'basic rates (mbps)') {
                currentNetwork.required.basicRates = value;
            } else if (key === 'other rates (mbps)' || key === 'supported rates (mbps)') {
                currentNetwork.required.supportedRates = value;
            }
        }

        // Add last network
        if (currentNetwork) {
            currentNetwork.valid = (
                currentNetwork.required.ssid !== undefined &&
                currentNetwork.required.signalDbm !== undefined
            );
            if (currentNetwork.valid) {
                networks.push(currentNetwork);
            }
        }

        return networks;
    },

    /**
     * Parse Linux nmcli device wifi list output
     * Required fields: SIGNAL, BARS, RATE, SSID
     */
    parseLinuxData(rawData) {
        const networks = [];
        const lines = rawData.split('\n');

        // Find header line to determine column positions
        let headerLine = null;
        let headerIndex = -1;

        for (let i = 0; i < lines.length; i++) {
            if (lines[i].includes('SSID') && lines[i].includes('SIGNAL')) {
                headerLine = lines[i];
                headerIndex = i;
                break;
            }
        }

        if (!headerLine) {
            // Try parsing without header (assume standard format)
            return this.parseLinuxDataNoHeader(rawData);
        }

        // Get column positions from header
        const columns = {};
        const possibleColumns = ['SSID', 'MODE', 'CHAN', 'RATE', 'SIGNAL', 'BARS', 'SECURITY'];

        for (const col of possibleColumns) {
            const idx = headerLine.indexOf(col);
            if (idx !== -1) {
                columns[col] = idx;
            }
        }

        // Parse data lines
        for (let i = headerIndex + 1; i < lines.length; i++) {
            const line = lines[i];
            if (!line.trim()) continue;

            const network = {
                os: 'linux',
                required: {},
                metadata: {},
                valid: false
            };

            // Check if this is the currently connected network (marked with *)
            const isConnected = line.startsWith('*');
            network.metadata.connected = isConnected;

            // Extract values based on column positions
            // This is tricky because columns are space-separated but SSIDs can have spaces
            const parts = line.replace(/^\*?\s*/, '').split(/\s+/);

            // Try to parse each field
            for (let j = 0; j < parts.length; j++) {
                const part = parts[j];

                // SIGNAL is usually in format "XX" (number)
                if (/^\d+$/.test(part) && parseInt(part) <= 100 && j > 0) {
                    const val = parseInt(part);
                    // Check if this could be signal (usually after RATE)
                    if (val <= 100 && !network.required.signal) {
                        // Check next part for BARS to confirm
                        const nextPart = parts[j + 1];
                        if (nextPart && /^[▂▄▆█_]+$/.test(nextPart)) {
                            network.required.signal = val;
                            // Convert signal percentage to dBm (approximate)
                            // Linux nmcli shows quality %, convert: dBm ≈ (quality/2) - 100
                            network.required.signalDbm = Math.round((val / 2) - 100);
                        }
                    }
                }

                // BARS are Unicode characters
                if (/^[▂▄▆█_]+$/.test(part)) {
                    const bars = this.countLinuxBars(part);
                    network.required.bars = bars;
                    network.required.barsDisplay = part;
                }

                // RATE is in format "XX Mbit/s"
                if (part.includes('Mbit/s') || /^\d+$/.test(part) && parts[j + 1] === 'Mbit/s') {
                    network.required.rate = part.replace('Mbit/s', '').trim() + ' Mbit/s';
                    if (parts[j + 1] === 'Mbit/s') {
                        network.required.rate = part + ' Mbit/s';
                    }
                }

                // MODE
                if (part === 'Infra' || part === 'Ad-Hoc' || part === 'AP') {
                    network.metadata.mode = part;
                }

                // SECURITY
                if (part.includes('WPA') || part.includes('WEP') || part === '--') {
                    network.metadata.security = part;
                    // Security can have multiple parts like "WPA2 802.1X"
                    if (parts[j + 1] && parts[j + 1].includes('802.1X')) {
                        network.metadata.security += ' ' + parts[j + 1];
                    }
                }

                // CHAN (channel number)
                if (/^\d+$/.test(part) && parseInt(part) <= 200 && !network.metadata.channel) {
                    const val = parseInt(part);
                    if (val >= 1 && val <= 200) {
                        network.metadata.channel = val;
                    }
                }
            }

            // SSID is typically the first field (after * if connected)
            // It's harder to extract if it has spaces
            const firstPart = parts[0];
            if (firstPart && !['Infra', 'Ad-Hoc', 'AP'].includes(firstPart)) {
                network.required.ssid = firstPart;
            }

            network.valid = (
                network.required.signal !== undefined &&
                network.required.signalDbm !== undefined
            );

            if (network.valid) {
                networks.push(network);
            }
        }

        return networks;
    },

    /**
     * Alternative Linux parser for when header isn't found
     */
    parseLinuxDataNoHeader(rawData) {
        const networks = [];
        const lines = rawData.split('\n');

        for (const line of lines) {
            if (!line.trim()) continue;

            const network = {
                os: 'linux',
                required: {},
                metadata: {},
                valid: false
            };

            // Look for signal strength pattern
            const signalMatch = line.match(/(\d+)\s+[▂▄▆█_]+/);
            if (signalMatch) {
                network.required.signal = parseInt(signalMatch[1]);
                network.required.signalDbm = Math.round((network.required.signal / 2) - 100);
            }

            // Look for bars
            const barsMatch = line.match(/([▂▄▆█_]+)/);
            if (barsMatch) {
                network.required.bars = this.countLinuxBars(barsMatch[1]);
                network.required.barsDisplay = barsMatch[1];
            }

            // Look for rate
            const rateMatch = line.match(/(\d+)\s*Mbit\/s/i);
            if (rateMatch) {
                network.required.rate = rateMatch[1] + ' Mbit/s';
            }

            // Connected indicator
            network.metadata.connected = line.startsWith('*');

            network.valid = network.required.signalDbm !== undefined;

            if (network.valid) {
                networks.push(network);
            }
        }

        return networks;
    },

    /**
     * Count filled bars in Linux BARS display
     * ▂▄▆█ = filled, _ = empty
     * Returns 1-5 based on filled characters
     */
    countLinuxBars(barsString) {
        const filledChars = ['▂', '▄', '▆', '█'];
        let count = 0;

        for (const char of barsString) {
            if (filledChars.includes(char)) {
                count++;
            }
        }

        // Map to 1-5 scale (4 bars possible + 1 for excellent)
        return Math.min(5, Math.max(1, count));
    },

    /**
     * Auto-detect OS from pasted data and parse accordingly
     */
    parseRFData(rawData, preferredOS = null) {
        const data = rawData.trim();

        if (!data) {
            return { valid: false, error: 'No data provided' };
        }

        // Auto-detect based on content if OS not specified
        let detectedOS = preferredOS;

        if (!detectedOS) {
            if (data.includes('WIFI') && data.includes('RSSI') && data.includes('dBm')) {
                detectedOS = 'osx';
            } else if (data.includes('netsh') || data.includes('SSID') && data.includes('Signal')) {
                detectedOS = 'windows';
            } else if (data.includes('nmcli') || data.includes('BARS') || /[▂▄▆█]/.test(data)) {
                detectedOS = 'linux';
            }
        }

        switch (detectedOS) {
            case 'osx':
                return this.parseOSXData(data);
            case 'windows':
                const windowsNetworks = this.parseWindowsData(data);
                if (windowsNetworks.length === 0) {
                    return { valid: false, error: 'No valid networks found in Windows data' };
                }
                if (windowsNetworks.length === 1) {
                    return windowsNetworks[0];
                }
                // Multiple networks - return array for selection
                return {
                    valid: true,
                    multipleNetworks: true,
                    networks: windowsNetworks,
                    os: 'windows'
                };
            case 'linux':
                const linuxNetworks = this.parseLinuxData(data);
                if (linuxNetworks.length === 0) {
                    return { valid: false, error: 'No valid networks found in Linux data' };
                }
                // Return connected network if found, otherwise first
                const connected = linuxNetworks.find(n => n.metadata.connected);
                if (connected) {
                    return connected;
                }
                if (linuxNetworks.length === 1) {
                    return linuxNetworks[0];
                }
                return {
                    valid: true,
                    multipleNetworks: true,
                    networks: linuxNetworks,
                    os: 'linux'
                };
            default:
                return { valid: false, error: 'Could not detect data format. Please select your OS.' };
        }
    },

    // ========== IDW INTERPOLATION ==========

    /**
     * Inverse Distance Weighting interpolation
     * Calculates signal strength at any point based on survey data
     *
     * Formula: Z(x,y) = Σ(w_i * z_i) / Σ(w_i)
     * where w_i = 1 / d_i^p
     */
    calculateIDW(x, y) {
        if (this.state.surveyPoints.length === 0) return null;
        if (this.state.surveyPoints.length === 1) {
            return this.state.surveyPoints[0].signalDbm;
        }

        const p = this.state.simulation.idwPower;
        let numerator = 0;
        let denominator = 0;
        const epsilon = 0.1; // Prevent division by zero

        for (const point of this.state.surveyPoints) {
            const dx = x - point.x;
            const dy = y - point.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // If very close to a survey point, return its exact value
            if (distance < 1) {
                return point.signalDbm;
            }

            const weight = 1 / Math.pow(distance + epsilon, p);
            numerator += weight * point.signalDbm;
            denominator += weight;
        }

        if (denominator === 0) return null;
        return numerator / denominator;
    },

    /**
     * Generate heatmap data using IDW interpolation
     */
    calculateHeatmap() {
        if (this.state.surveyPoints.length < 3) {
            this.state.simulation.heatmapData = null;
            return;
        }

        const resolution = this.state.simulation.gridResolution;
        const width = this.canvas.width;
        const height = this.canvas.height;

        const heatmapData = [];

        for (let y = 0; y < height; y += resolution) {
            for (let x = 0; x < width; x += resolution) {
                const signal = this.calculateIDW(x, y);
                if (signal !== null) {
                    heatmapData.push({ x, y, signal });
                }
            }
        }

        this.state.simulation.heatmapData = heatmapData;
    },

    /**
     * Convert signal strength (dBm) to color
     * -30 dBm = excellent (green)
     * -50 dBm = good (yellow-green)
     * -70 dBm = fair (yellow)
     * -85 dBm = weak (orange)
     * -90+ dBm = very weak (red)
     */
    signalToColor(signalDbm) {
        const minSignal = -90;
        const maxSignal = -30;

        // Clamp signal to range
        let signal = Math.max(minSignal, Math.min(maxSignal, signalDbm));

        // Normalize to 0-1
        const normalized = (signal - minSignal) / (maxSignal - minSignal);

        let r, g, b;
        if (normalized < 0.5) {
            // Red to Yellow
            r = 255;
            g = Math.floor(normalized * 2 * 255);
            b = 0;
        } else {
            // Yellow to Green
            r = Math.floor((1 - (normalized - 0.5) * 2) * 255);
            g = 255;
            b = 0;
        }

        return 'rgba(' + r + ',' + g + ',' + b + ', 0.5)';
    },

    /**
     * Get signal quality category
     */
    getSignalQuality(signalDbm) {
        if (signalDbm >= -50) return { label: 'Excellent', class: 'good' };
        if (signalDbm >= -60) return { label: 'Good', class: 'good' };
        if (signalDbm >= -70) return { label: 'Fair', class: 'medium' };
        if (signalDbm >= -80) return { label: 'Weak', class: 'poor' };
        return { label: 'Very Weak', class: 'poor' };
    },

    /**
     * Draw heatmap on canvas with smooth interpolation
     */
    drawHeatmap() {
        if (!this.state.simulation.heatmapData || this.state.simulation.heatmapData.length === 0) {
            return;
        }

        const resolution = this.state.simulation.gridResolution;
        const width = this.canvas.width;
        const height = this.canvas.height;

        this.ctx.save();

        // Create a lookup grid for interpolation
        const grid = {};
        for (const point of this.state.simulation.heatmapData) {
            const key = point.x + '_' + point.y;
            grid[key] = point.signal;
        }

        const getGridSignal = (x, y) => {
            const key = x + '_' + y;
            return grid[key] !== undefined ? grid[key] : null;
        };

        // Bilinear interpolation for smooth rendering
        const interpolateSignal = (x, y) => {
            const x0 = Math.floor(x / resolution) * resolution;
            const x1 = x0 + resolution;
            const y0 = Math.floor(y / resolution) * resolution;
            const y1 = y0 + resolution;

            const s00 = getGridSignal(x0, y0);
            const s10 = getGridSignal(x1, y0);
            const s01 = getGridSignal(x0, y1);
            const s11 = getGridSignal(x1, y1);

            const validCorners = [s00, s10, s01, s11].filter(s => s !== null);
            if (validCorners.length === 0) return null;

            if (validCorners.length < 4) {
                const distances = [];
                if (s00 !== null) distances.push({ signal: s00, dist: Math.hypot(x - x0, y - y0) });
                if (s10 !== null) distances.push({ signal: s10, dist: Math.hypot(x - x1, y - y0) });
                if (s01 !== null) distances.push({ signal: s01, dist: Math.hypot(x - x0, y - y1) });
                if (s11 !== null) distances.push({ signal: s11, dist: Math.hypot(x - x1, y - y1) });
                distances.sort((a, b) => a.dist - b.dist);
                return distances[0].signal;
            }

            const tx = (x - x0) / resolution;
            const ty = (y - y0) / resolution;

            const s0 = s00 * (1 - tx) + s10 * tx;
            const s1 = s01 * (1 - tx) + s11 * tx;

            return s0 * (1 - ty) + s1 * ty;
        };

        // Render at sub-grid resolution for smooth appearance
        const renderResolution = 4;

        for (let y = 0; y < height; y += renderResolution) {
            for (let x = 0; x < width; x += renderResolution) {
                const sampleX = x + renderResolution / 2;
                const sampleY = y + renderResolution / 2;
                const signal = interpolateSignal(sampleX, sampleY);

                if (signal !== null) {
                    const color = this.signalToColor(signal);
                    this.ctx.fillStyle = color;
                    this.ctx.fillRect(x, y, renderResolution, renderResolution);
                }
            }
        }

        this.ctx.restore();
    },

    // ========== INITIALIZATION ==========

    init() {
        console.log('Initializing WiFi Survey Tool...');

        this.canvas = document.getElementById('rfCanvas');
        this.rulerTop = document.getElementById('rulerTop');
        this.rulerLeft = document.getElementById('rulerLeft');
        this.rulerRight = document.getElementById('rulerRight');
        this.rulerBottom = document.getElementById('rulerBottom');

        if (!this.canvas) {
            console.error('Canvas element not found');
            return;
        }

        this.ctx = this.canvas.getContext('2d');
        if (!this.ctx) {
            console.error('Failed to get 2D context');
            return;
        }

        this.setupEventListeners();
        this.setupModalEventListeners();
        this.render();
        if (typeof WifiWalkSurvey !== 'undefined') {
            this.walk = WifiWalkSurvey;
            this.walk.attach(this);
        }

        console.log('WiFi Survey Tool initialized successfully');
    },

    setupEventListeners() {
        // Upload handlers
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('floorPlanInput');

        if (uploadArea) {
            uploadArea.addEventListener('click', () => {
                if (fileInput) fileInput.click();
            });
        }

        if (fileInput) {
            fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
        }

        // Calibration handlers
        const calibrationBtn = document.getElementById('startCalibrationBtn');
        const calibrationDistance = document.getElementById('calibrationDistance');
        const calibrationUnit = document.getElementById('calibrationUnit');

        if (calibrationDistance) {
            calibrationDistance.addEventListener('input', () => {
                const hasDistance = parseFloat(calibrationDistance.value) > 0;
                const hasImage = this.state.floorPlan.image !== null;
                if (calibrationBtn) {
                    calibrationBtn.disabled = !hasDistance || !hasImage;
                }
            });
        }

        if (calibrationUnit) {
            calibrationUnit.addEventListener('change', () => {
                this.state.calibration.unit = calibrationUnit.value;
                if (this.state.calibration.pixelsPerUnit) {
                    this.updateRulers();
                }
            });
        }

        if (calibrationBtn) {
            calibrationBtn.addEventListener('click', () => this.startCalibration());
        }

        // Visualization controls
        const showHeatmap = document.getElementById('showHeatmap');
        const regenerateHeatmapBtn = document.getElementById('regenerateHeatmapBtn');
        const gridResolution = document.getElementById('gridResolution');
        const gridResValue = document.getElementById('gridResValue');
        const idwPower = document.getElementById('idwPower');
        const idwPowerValue = document.getElementById('idwPowerValue');

        if (showHeatmap) {
            showHeatmap.addEventListener('change', () => {
                this.state.simulation.showHeatmap = showHeatmap.checked;
                if (showHeatmap.checked && this.state.surveyPoints.length >= 3) {
                    this.calculateHeatmap();
                }
                this.updateMinPointsWarning();
                this.render();
            });
        }

        if (regenerateHeatmapBtn) {
            regenerateHeatmapBtn.addEventListener('click', () => {
                if (this.state.surveyPoints.length >= 3) {
                    this.calculateHeatmap();
                    this.render();
                    this.updateStatus('Heatmap regenerated');
                } else {
                    this.updateStatus('Need at least 3 survey points for heatmap');
                }
            });
        }

        if (gridResolution) {
            gridResolution.addEventListener('input', () => {
                this.state.simulation.gridResolution = parseInt(gridResolution.value);
                if (gridResValue) gridResValue.textContent = gridResolution.value;
                if (this.state.simulation.showHeatmap && this.state.surveyPoints.length >= 3) {
                    this.calculateHeatmap();
                    this.render();
                }
            });
        }

        if (idwPower) {
            idwPower.addEventListener('input', () => {
                this.state.simulation.idwPower = parseFloat(idwPower.value);
                if (idwPowerValue) idwPowerValue.textContent = idwPower.value;
                if (this.state.simulation.showHeatmap && this.state.surveyPoints.length >= 3) {
                    this.calculateHeatmap();
                    this.render();
                }
            });
        }

        // View controls
        const zoomInBtn = document.getElementById('zoomInBtn');
        const zoomOutBtn = document.getElementById('zoomOutBtn');
        const resetViewBtn = document.getElementById('resetViewBtn');

        if (zoomInBtn) {
            zoomInBtn.addEventListener('click', () => this.zoomIn());
        }

        if (zoomOutBtn) {
            zoomOutBtn.addEventListener('click', () => this.zoomOut());
        }

        if (resetViewBtn) {
            resetViewBtn.addEventListener('click', () => this.resetView());
        }

        // Survey points management
        const clearAllPointsBtn = document.getElementById('clearAllPointsBtn');
        const exportDataBtn = document.getElementById('exportDataBtn');
        const importDataBtn = document.getElementById('importDataBtn');
        const importFileInput = document.getElementById('importFileInput');

        if (clearAllPointsBtn) {
            clearAllPointsBtn.addEventListener('click', () => this.clearAllPoints());
        }

        if (exportDataBtn) {
            exportDataBtn.addEventListener('click', () => this.exportSurveyData());
        }

        if (importDataBtn) {
            importDataBtn.addEventListener('click', () => {
                if (importFileInput) importFileInput.click();
            });
        }

        if (importFileInput) {
            importFileInput.addEventListener('change', (e) => this.importSurveyData(e));
        }

        // Canvas event listeners
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        this.canvas.addEventListener('mouseleave', (e) => this.handleMouseLeave(e));

        // Set default cursor to indicate canvas is interactive
        this.canvas.style.cursor = 'crosshair';
        this.canvas.addEventListener('wheel', (e) => this.handleWheel(e), { passive: false });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));

        window.addEventListener('resize', () => {
            this.updateRulers();
        });
    },

    setupModalEventListeners() {
        const modal = document.getElementById('surveyModal');
        const closeBtn = document.getElementById('closeModalBtn');
        const cancelBtn = document.getElementById('cancelSurveyBtn');
        const saveBtn = document.getElementById('saveSurveyBtn');
        const rfDataInput = document.getElementById('rfDataInput');
        const metadataToggle = document.getElementById('metadataToggle');
        const ssidSelect = document.getElementById('ssidSelect');

        // Close modal handlers
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeModal());
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => this.closeModal());
        }

        // Close on overlay click
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }

        // Save button
        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.saveSurveyPoint());
        }

        // OS tab switching
        const osTabs = document.querySelectorAll('.os-tab');
        osTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                this.switchOSTab(tab.dataset.os);
            });
        });

        // Copy command buttons
        const copyBtns = document.querySelectorAll('.copy-btn');
        copyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const command = btn.dataset.command;
                navigator.clipboard.writeText(command).then(() => {
                    btn.textContent = 'Copied!';
                    setTimeout(() => {
                        btn.textContent = 'Copy';
                    }, 2000);
                });
            });
        });

        // RF data input parsing
        if (rfDataInput) {
            rfDataInput.addEventListener('input', () => {
                this.parseAndPreviewData();
            });
        }

        // Metadata toggle
        if (metadataToggle) {
            metadataToggle.addEventListener('click', () => {
                const metadataSection = document.getElementById('metadataSection');
                if (metadataSection) {
                    metadataSection.classList.toggle('visible');
                    metadataToggle.textContent = metadataSection.classList.contains('visible')
                        ? 'Hide additional metadata'
                        : 'Show additional metadata';
                }
            });
        }

        // SSID selector
        if (ssidSelect) {
            ssidSelect.addEventListener('change', () => {
                this.selectNetwork(ssidSelect.value);
            });
        }
    },

    // ========== MODAL HANDLERS ==========

    openModal(x, y) {
        this.state.pendingPoint = { x, y };
        this.state.modal.isOpen = true;
        this.state.modal.parsedData = null;
        this.state.modal.allNetworks = [];

        const modal = document.getElementById('surveyModal');
        const rfDataInput = document.getElementById('rfDataInput');
        const pointLabelInput = document.getElementById('pointLabelInput');
        const parsedDataPreview = document.getElementById('parsedDataPreview');
        const ssidSelector = document.getElementById('ssidSelector');
        const saveBtn = document.getElementById('saveSurveyBtn');

        if (modal) modal.classList.add('active');
        if (rfDataInput) rfDataInput.value = '';
        if (pointLabelInput) pointLabelInput.value = '';
        if (parsedDataPreview) parsedDataPreview.classList.remove('has-data');
        if (ssidSelector) ssidSelector.style.display = 'none';
        if (saveBtn) saveBtn.disabled = true;

        // Focus the text area
        setTimeout(() => {
            if (rfDataInput) rfDataInput.focus();
        }, 100);
    },

    closeModal() {
        this.state.modal.isOpen = false;
        this.state.pendingPoint = null;
        this.state.modal.parsedData = null;
        this.state.modal.allNetworks = [];

        const modal = document.getElementById('surveyModal');
        if (modal) modal.classList.remove('active');
    },

    switchOSTab(os) {
        this.state.modal.selectedOS = os;

        // Update tab UI
        const tabs = document.querySelectorAll('.os-tab');
        tabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.os === os);
        });

        // Show/hide command boxes
        document.getElementById('osxCommand').style.display = os === 'osx' ? 'flex' : 'none';
        document.getElementById('windowsCommand').style.display = os === 'windows' ? 'flex' : 'none';
        document.getElementById('linuxCommand').style.display = os === 'linux' ? 'flex' : 'none';

        // Re-parse if there's data
        this.parseAndPreviewData();
    },

    parseAndPreviewData() {
        const rfDataInput = document.getElementById('rfDataInput');
        const parsedDataPreview = document.getElementById('parsedDataPreview');
        const parsedDataFields = document.getElementById('parsedDataFields');
        const metadataSection = document.getElementById('metadataSection');
        const ssidSelector = document.getElementById('ssidSelector');
        const ssidSelect = document.getElementById('ssidSelect');
        const saveBtn = document.getElementById('saveSurveyBtn');

        if (!rfDataInput || !rfDataInput.value.trim()) {
            if (parsedDataPreview) parsedDataPreview.classList.remove('has-data');
            if (saveBtn) saveBtn.disabled = true;
            return;
        }

        const result = this.parseRFData(rfDataInput.value, this.state.modal.selectedOS);

        // Handle multiple networks
        if (result.multipleNetworks) {
            this.state.modal.allNetworks = result.networks;

            // Populate SSID selector
            if (ssidSelect && ssidSelector) {
                ssidSelect.innerHTML = '';
                result.networks.forEach((network, index) => {
                    const option = document.createElement('option');
                    option.value = index;
                    const ssid = network.required.ssid || 'Unknown SSID';
                    const signal = network.required.signalDbm || '?';
                    option.textContent = ssid + ' (' + signal + ' dBm)';
                    ssidSelect.appendChild(option);
                });
                ssidSelector.style.display = 'block';
            }

            // Select first network by default
            this.selectNetwork(0);
            return;
        }

        // Hide SSID selector for single network
        if (ssidSelector) ssidSelector.style.display = 'none';

        if (!result.valid) {
            if (parsedDataPreview) parsedDataPreview.classList.remove('has-data');
            if (saveBtn) saveBtn.disabled = true;
            this.updateStatus('Parse error: ' + (result.error || 'Invalid data format'));
            return;
        }

        this.state.modal.parsedData = result;
        this.displayParsedData(result);
    },

    selectNetwork(index) {
        const network = this.state.modal.allNetworks[index];
        if (!network) return;

        this.state.modal.parsedData = network;
        this.displayParsedData(network);
    },

    displayParsedData(data) {
        const parsedDataPreview = document.getElementById('parsedDataPreview');
        const parsedDataFields = document.getElementById('parsedDataFields');
        const metadataSection = document.getElementById('metadataSection');
        const saveBtn = document.getElementById('saveSurveyBtn');

        if (!parsedDataPreview || !parsedDataFields) return;

        parsedDataPreview.classList.add('has-data');

        // Build required fields display
        let fieldsHtml = '';
        const quality = this.getSignalQuality(data.required.signalDbm);

        fieldsHtml += '<div class="parsed-field">';
        fieldsHtml += '<span class="parsed-field-label">Signal Strength:</span>';
        fieldsHtml += '<span class="parsed-field-value ' + quality.class + '">' + data.required.signalDbm + ' dBm (' + quality.label + ')</span>';
        fieldsHtml += '</div>';

        if (data.required.ssid) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">SSID:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.ssid + '</span>';
            fieldsHtml += '</div>';
        }

        if (data.required.noise !== undefined) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">Noise:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.noise + ' dBm</span>';
            fieldsHtml += '</div>';
        }

        if (data.required.snr !== undefined) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">SNR:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.snr + ' dB</span>';
            fieldsHtml += '</div>';
        }

        if (data.required.channel) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">Channel:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.channel + '</span>';
            fieldsHtml += '</div>';
        }

        if (data.required.channelNumber !== undefined) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">Channel Number:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.channelNumber;
            if (data.required.band) fieldsHtml += ' (' + data.required.band + ')';
            if (data.required.channelWidth) fieldsHtml += ' / ' + data.required.channelWidth;
            fieldsHtml += '</span></div>';
        }

        if (data.required.countryCode) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">Country Code:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.countryCode + '</span>';
            fieldsHtml += '</div>';
        }

        if (data.required.basicRates) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">Basic Rates:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.basicRates + '</span>';
            fieldsHtml += '</div>';
        }

        if (data.required.supportedRates) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">Supported Rates:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.supportedRates + '</span>';
            fieldsHtml += '</div>';
        }

        if (data.required.rate) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">Rate:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.rate + '</span>';
            fieldsHtml += '</div>';
        }

        if (data.required.bars !== undefined) {
            fieldsHtml += '<div class="parsed-field">';
            fieldsHtml += '<span class="parsed-field-label">Signal Bars:</span>';
            fieldsHtml += '<span class="parsed-field-value">' + data.required.bars + '/5';
            if (data.required.barsDisplay) fieldsHtml += ' (' + data.required.barsDisplay + ')';
            fieldsHtml += '</span></div>';
        }

        parsedDataFields.innerHTML = fieldsHtml;

        // Build metadata section
        if (metadataSection && data.metadata) {
            let metaHtml = '';
            for (const [key, value] of Object.entries(data.metadata)) {
                if (value !== undefined && value !== null && value !== '') {
                    metaHtml += '<div><strong>' + key + ':</strong> ' + value + '</div>';
                }
            }
            metadataSection.innerHTML = metaHtml || '<div>No additional metadata</div>';
        }

        // Enable save button
        if (saveBtn) saveBtn.disabled = false;
    },

    saveSurveyPoint() {
        if (!this.state.pendingPoint || !this.state.modal.parsedData) {
            return;
        }

        const pointLabel = document.getElementById('pointLabelInput');
        const label = pointLabel ? pointLabel.value.trim() : '';

        const point = {
            id: 'point-' + Date.now(),
            x: this.state.pendingPoint.x,
            y: this.state.pendingPoint.y,
            signalDbm: this.state.modal.parsedData.required.signalDbm,
            label: label || ('Point ' + (this.state.surveyPoints.filter(p => !p.walkId).length + 1)),
            os: this.state.modal.parsedData.os,
            timestamp: new Date().toISOString(),
            data: this.state.modal.parsedData
        };

        this.state.surveyPoints.push(point);
        this.closeModal();
        this.updateSurveyPointsList();
        this.updateMinPointsWarning();

        // Regenerate heatmap if enabled
        if (this.state.simulation.showHeatmap && this.state.surveyPoints.length >= 3) {
            this.calculateHeatmap();
        }

        this.render();
        this.updateStatus('Survey point added: ' + point.label + ' (' + point.signalDbm + ' dBm)');
    },

    // ========== SURVEY POINT MANAGEMENT ==========

    updateSurveyPointsList() {
        const listContainer = document.getElementById('surveyPointsList');
        const pointCount = document.getElementById('pointCount');
        const clearAllBtn = document.getElementById('clearAllPointsBtn');
        const exportBtn = document.getElementById('exportDataBtn');
        const walkRows = this.walk ? this.walk.listRows() : [];
        const manualPoints = this.state.surveyPoints.filter(p => !p.walkId);
        const hasData = this.state.surveyPoints.length > 0 || walkRows.length > 0;

        if (pointCount) {
            pointCount.textContent = this.state.surveyPoints.length;
        }

        if (clearAllBtn) {
            clearAllBtn.disabled = !hasData;
        }

        if (exportBtn) {
            exportBtn.disabled = !hasData;
        }

        if (!listContainer) return;

        if (!hasData) {
            listContainer.innerHTML = '<div style="color: #6c757d; font-size: 12px; padding: 10px; text-align: center;">Click on the map to add survey points</div>';
            return;
        }

        let html = '';
        for (const point of manualPoints) {
            const quality = this.getSignalQuality(point.signalDbm);
            const colorMap = { good: '#28a745', medium: '#ffc107', poor: '#dc3545' };

            html += '<div class="survey-point-item" data-id="' + point.id + '">';
            html += '<div>';
            html += '<span class="signal-indicator" style="background-color: ' + colorMap[quality.class] + ';"></span>';
            html += '<span>' + point.label + '</span>';
            html += '<span style="color: #6c757d; margin-left: 8px;">(' + point.signalDbm + ' dBm)</span>';
            html += '</div>';
            html += '<button class="delete-btn" data-id="' + point.id + '" title="Delete point">X</button>';
            html += '</div>';
        }

        listContainer.innerHTML = html;

        // Add delete button handlers
        const deleteBtns = listContainer.querySelectorAll('.delete-btn');
        deleteBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deletePoint(btn.dataset.id);
            });
        });

        // Add click handler to highlight point on canvas
        const items = listContainer.querySelectorAll('.survey-point-item');
        items.forEach(item => {
            item.addEventListener('click', () => {
                this.highlightPoint(item.dataset.id);
            });
        });

        listContainer.prepend(...walkRows);
    },

    // Replaces all points and redraws everything that depends on them
    setPoints(points) {
        this.state.surveyPoints = points;
        this.state.selectedPoint = null;
        this.updateSurveyPointsList();
        this.updateMinPointsWarning();
        this.state.simulation.heatmapData = null;
        if (this.state.simulation.showHeatmap && points.length >= 3) {
            this.calculateHeatmap();
        }
        this.render();
    },

    deletePoint(pointId) {
        this.state.surveyPoints = this.state.surveyPoints.filter(p => p.id !== pointId);
        this.updateSurveyPointsList();
        this.updateMinPointsWarning();

        if (this.state.simulation.showHeatmap) {
            if (this.state.surveyPoints.length >= 3) {
                this.calculateHeatmap();
            } else {
                this.state.simulation.heatmapData = null;
            }
        }

        this.render();
        this.updateStatus('Survey point deleted');
    },

    clearAllPoints() {
        if (confirm('Are you sure you want to delete all survey points?')) {
            this.state.surveyPoints = [];
            this.state.simulation.heatmapData = null;
            if (this.walk) this.walk.clear();
            this.updateSurveyPointsList();
            this.updateMinPointsWarning();
            this.render();
            this.updateStatus('All survey points cleared');
        }
    },

    highlightPoint(pointId) {
        const point = this.state.surveyPoints.find(p => p.id === pointId);
        if (!point) return;

        this.state.selectedPoint = point;
        this.render();

        // Pan to point if outside viewport
        // (Optional: implement center on point)
    },

    updateMinPointsWarning() {
        const warning = document.getElementById('minPointsWarning');
        const showHeatmap = document.getElementById('showHeatmap');

        if (warning && showHeatmap) {
            const shouldShow = showHeatmap.checked && this.state.surveyPoints.length < 3;
            warning.style.display = shouldShow ? 'block' : 'none';
        }
    },

    // ========== EXPORT/IMPORT ==========

    exportSurveyData() {
        const walks = this.walk ? this.walk.walks.filter(w => w !== this.walk.active) : [];
        if (this.state.surveyPoints.length === 0 && walks.length === 0) {
            this.updateStatus('No data to export');
            return;
        }

        const exportData = {
            version: '1.0',
            exportDate: new Date().toISOString(),
            calibration: this.state.calibration.pixelsPerUnit ? {
                pixelsPerUnit: this.state.calibration.pixelsPerUnit,
                unit: this.state.calibration.unit
            } : null,
            floorPlan: this.state.floorPlan.filename ? {
                filename: this.state.floorPlan.filename,
                width: this.canvas.width,
                height: this.canvas.height,
                image: this.state.floorPlan.image.src
            } : null,
            walks: walks,
            surveyPoints: this.state.surveyPoints
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'wifi-survey-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.updateStatus('Survey data exported');
    },

    importSurveyData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);

                if (!data.surveyPoints || !Array.isArray(data.surveyPoints)) {
                    throw new Error('Invalid survey data format');
                }

                // Validate each point has required fields
                for (const point of data.surveyPoints) {
                    if (point.x === undefined || point.y === undefined || point.signalDbm === undefined) {
                        throw new Error('Invalid point data');
                    }
                }

                // Merge or replace points
                const hasData = this.state.surveyPoints.length > 0 || (this.walk && this.walk.walks.length > 0);
                const action = hasData
                    ? confirm('Merge with existing points? (Cancel to replace all)')
                    : true;

                if (action === false) {
                    this.state.surveyPoints = [];
                    if (this.walk) this.walk.clear();
                }

                // Import calibration if there is none yet, or if replacing everything
                if (data.calibration && (!this.state.calibration.pixelsPerUnit || action === false)) {
                    this.state.calibration.pixelsPerUnit = data.calibration.pixelsPerUnit;
                    this.state.calibration.unit = data.calibration.unit || 'feet';
                    this.updateRulers();
                }

                // Restore the floor plan. Backups made before 2027 do not include it.
                const plan = data.floorPlan;
                const hasImage = plan && typeof plan.image === 'string' && plan.image.startsWith('data:image/');
                if (hasImage && (!this.state.floorPlan.image || action === false)) {
                    this.loadFloorPlan(plan.image, plan.filename);
                }
                const importedPoints = this.walk
                    ? this.walk.importWalks(data.walks, data.surveyPoints)
                    : data.surveyPoints;

                // Add imported points with new IDs
                for (const point of importedPoints) {
                    const newPoint = {
                        ...point,
                        id: 'point-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
                    };
                    this.state.surveyPoints.push(newPoint);
                }

                this.updateSurveyPointsList();
                this.updateMinPointsWarning();

                if (this.state.simulation.showHeatmap && this.state.surveyPoints.length >= 3) {
                    this.calculateHeatmap();
                }

                this.render();
                this.updateStatus('Imported ' + data.surveyPoints.length + ' survey points');
            } catch (error) {
                console.error('Import error:', error);
                this.updateStatus('Error importing data: ' + error.message);
            }
        };

        reader.readAsText(file);

        // Reset file input
        event.target.value = '';
    },

    // ========== CANVAS HANDLERS ==========

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];
        if (!validTypes.includes(file.type)) {
            this.updateStatus('Error: Invalid file type. Please upload PNG, JPG, or PDF');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => this.loadFloorPlan(e.target.result, file.name);
        reader.readAsDataURL(file);
    },

    loadFloorPlan(source, filename) {
        this.updateStatus('Loading floor plan...');

        const img = new Image();
        img.onload = () => {
            console.log('Floor plan image loaded:', img.width, 'x', img.height);

            this.state.floorPlan.image = img;
            this.state.floorPlan.filename = filename;

            // Resize canvas to fit image
            const maxWidth = 1200;
            const maxHeight = 800;

            if (img.width <= maxWidth && img.height <= maxHeight) {
                this.canvas.width = img.width;
                this.canvas.height = img.height;
                this.state.floorPlan.scale = 1.0;
                this.state.floorPlan.offset = { x: 0, y: 0 };
            } else {
                const scaleX = maxWidth / img.width;
                const scaleY = maxHeight / img.height;
                const scale = Math.min(scaleX, scaleY);

                this.canvas.width = Math.floor(img.width * scale);
                this.canvas.height = Math.floor(img.height * scale);
                this.state.floorPlan.scale = scale;
                this.state.floorPlan.offset = { x: 0, y: 0 };
            }

            // Enable calibration button if distance is set
            const calibrationDistance = document.getElementById('calibrationDistance');
            const calibrationBtn = document.getElementById('startCalibrationBtn');
            if (calibrationDistance && calibrationBtn) {
                const hasDistance = parseFloat(calibrationDistance.value) > 0;
                calibrationBtn.disabled = !hasDistance;
            }

            this.updateRulers();
            this.render();

            this.updateStatus('Floor plan loaded: ' + filename + ' (' + img.width + 'x' + img.height + ')');
        };

        img.onerror = () => {
            console.error('Failed to load image');
            this.updateStatus('Error: Failed to load image');
        };

        img.src = source;
    },

    screenToCanvas(screenX, screenY) {
        const rect = this.canvas.getBoundingClientRect();
        const x = screenX - rect.left;
        const y = screenY - rect.top;

        const canvasX = (x / rect.width) * this.canvas.width;
        const canvasY = (y / rect.height) * this.canvas.height;

        const worldX = (canvasX - this.state.viewport.offsetX) / this.state.viewport.scale;
        const worldY = (canvasY - this.state.viewport.offsetY) / this.state.viewport.scale;

        return { x: worldX, y: worldY };
    },

    handleMouseMove(event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const canvasX = (x / rect.width) * this.canvas.width;
        const canvasY = (y / rect.height) * this.canvas.height;

        // Check if we should start dragging (mouse is down and moved past threshold)
        if (this.state.mouse.isDown && !this.state.mouse.isDragging && !this.state.viewport.isPanning) {
            const dx = canvasX - this.state.mouse.downX;
            const dy = canvasY - this.state.mouse.downY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance > this.state.mouse.dragThreshold) {
                // Start panning
                if (this.walk) this.walk.cancelHold();
                this.state.mouse.isDragging = true;
                this.state.viewport.isPanning = true;
                this.state.viewport.panStartX = this.state.mouse.downX;
                this.state.viewport.panStartY = this.state.mouse.downY;
                this.canvas.style.cursor = 'grabbing';
            }
        }

        // Handle active panning
        if (this.state.viewport.isPanning) {
            const deltaX = canvasX - this.state.viewport.panStartX;
            const deltaY = canvasY - this.state.viewport.panStartY;

            this.state.viewport.offsetX += deltaX;
            this.state.viewport.offsetY += deltaY;

            this.state.viewport.panStartX = canvasX;
            this.state.viewport.panStartY = canvasY;

            this.render();
            return;
        }

        const pos = this.screenToCanvas(event.clientX, event.clientY);

        // Update cursor position display
        const posDisplay = document.getElementById('cursorPosition');
        if (posDisplay) {
            let displayText = '';

            if (this.state.calibration.pixelsPerUnit) {
                const realX = pos.x / this.state.calibration.pixelsPerUnit;
                const realY = pos.y / this.state.calibration.pixelsPerUnit;
                const unit = this.state.calibration.unit;
                displayText = 'X: ' + realX.toFixed(2) + unit + ', Y: ' + realY.toFixed(2) + unit;
            } else {
                displayText = 'X: ' + Math.round(pos.x) + 'px, Y: ' + Math.round(pos.y) + 'px';
            }

            // Show interpolated signal at cursor if heatmap is enabled
            if (this.state.simulation.showHeatmap && this.state.surveyPoints.length >= 3) {
                const signal = this.calculateIDW(pos.x, pos.y);
                if (signal !== null) {
                    displayText += ' | Signal: ' + signal.toFixed(1) + ' dBm';
                }
            }

            posDisplay.textContent = displayText;
        }
    },

    handleMouseDown(event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const screenCanvasX = (x / rect.width) * this.canvas.width;
        const screenCanvasY = (y / rect.height) * this.canvas.height;

        // Middle mouse button - immediate pan (legacy support)
        if (event.button === 1) {
            this.state.viewport.isPanning = true;
            this.state.viewport.panStartX = screenCanvasX;
            this.state.viewport.panStartY = screenCanvasY;
            this.canvas.style.cursor = 'grabbing';
            event.preventDefault();
            return;
        }

        // Left mouse button - track for click vs drag detection
        if (event.button === 0) {
            this.state.mouse.isDown = true;
            this.state.mouse.isDragging = false;
            this.state.mouse.downX = screenCanvasX;
            this.state.mouse.downY = screenCanvasY;
            this.state.mouse.downTime = Date.now();

            // Shift+click for immediate pan (legacy support)
            if (event.shiftKey) {
                this.state.viewport.isPanning = true;
                this.state.viewport.panStartX = screenCanvasX;
                this.state.viewport.panStartY = screenCanvasY;
                this.canvas.style.cursor = 'grabbing';
            } else if (this.walk) {
                this.walk.startHold(event);
            }
            event.preventDefault();
        }
    },

    handleMouseUp(event) {
        const wasDragging = this.state.mouse.isDragging;
        const wasDown = this.state.mouse.isDown;
        if (this.walk) this.walk.cancelHold();

        // Reset panning state
        if (this.state.viewport.isPanning) {
            this.state.viewport.isPanning = false;
            this.canvas.style.cursor = 'crosshair';
        }

        // Reset mouse state
        this.state.mouse.isDown = false;
        this.state.mouse.isDragging = false;

        // If we were dragging, don't process as click
        if (wasDragging) {
            return;
        }

        // If left button wasn't down, ignore
        if (!wasDown || event.button !== 0) {
            return;
        }

        // This was a click (not a drag) - process click actions
        // Don't handle clicks if modal is open
        if (this.state.modal.isOpen) return;

        const pos = this.screenToCanvas(event.clientX, event.clientY);

        // Priority 1: Calibration mode
        if (this.state.calibration.isCalibrating) {
            if (!this.state.calibration.point1) {
                this.state.calibration.point1 = { x: pos.x, y: pos.y };
                this.updateStatus('Calibration: Click second point');
                this.render();
            } else if (!this.state.calibration.point2) {
                this.state.calibration.point2 = { x: pos.x, y: pos.y };
                this.completeCalibration();
            }
            return;
        }

        // During a walking survey, a click marks a turn
        if (this.walk && this.walk.active) {
            this.walk.click(pos, this.state.mouse.downTime);
            return;
        }

        // Priority 2: Check if clicking on an existing survey point
        for (const point of this.state.surveyPoints) {
            const dx = pos.x - point.x;
            const dy = pos.y - point.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance <= (point.walkId ? 4 : 15)) {
                this.highlightPoint(point.id);
                return;
            }
        }

        // Priority 3: Add new survey point (open modal)
        if (this.state.floorPlan.image) {
            this.openModal(pos.x, pos.y);
        } else {
            this.updateStatus('Please upload a floor plan first');
        }
    },

    handleMouseLeave(event) {
        // Reset mouse and panning state when cursor leaves canvas
        if (this.walk) this.walk.cancelHold();
        if (this.state.viewport.isPanning) {
            this.state.viewport.isPanning = false;
        }
        this.state.mouse.isDown = false;
        this.state.mouse.isDragging = false;
        this.canvas.style.cursor = 'crosshair';
    },

    handleWheel(event) {
        event.preventDefault();

        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const screenX = (x / rect.width) * this.canvas.width;
        const screenY = (y / rect.height) * this.canvas.height;

        const scaleFactor = event.deltaY < 0 ? 1.1 : 0.9;
        this.zoomAtPoint(screenX, screenY, scaleFactor);
    },

    handleKeyDown(event) {
        // Escape to close modal
        if (event.key === 'Escape' && this.state.modal.isOpen) {
            this.closeModal();
            return;
        }

        // Escape to cancel calibration
        if (event.key === 'Escape' && this.state.calibration.isCalibrating) {
            this.state.calibration.isCalibrating = false;
            this.state.calibration.point1 = null;
            this.state.calibration.point2 = null;
            this.canvas.style.cursor = 'default';
            this.render();
            this.updateStatus('Calibration cancelled');
            return;
        }

        // Delete selected point
        if ((event.key === 'Delete' || event.key === 'Backspace') && this.state.selectedPoint) {
            this.deletePoint(this.state.selectedPoint.id);
            this.state.selectedPoint = null;
        }
    },

    // ========== ZOOM CONTROLS ==========

    zoomIn() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        this.zoomAtPoint(centerX, centerY, 1.25);
    },

    zoomOut() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        this.zoomAtPoint(centerX, centerY, 0.8);
    },

    resetView() {
        this.state.viewport.scale = 1.0;
        this.state.viewport.offsetX = 0;
        this.state.viewport.offsetY = 0;
        this.updateZoomDisplay();
        this.render();
    },

    zoomAtPoint(screenX, screenY, scaleFactor) {
        const oldScale = this.state.viewport.scale;
        const newScale = Math.max(
            this.state.viewport.minScale,
            Math.min(this.state.viewport.maxScale, oldScale * scaleFactor)
        );

        if (newScale === oldScale) return;

        const worldX = (screenX - this.state.viewport.offsetX) / oldScale;
        const worldY = (screenY - this.state.viewport.offsetY) / oldScale;

        this.state.viewport.scale = newScale;

        this.state.viewport.offsetX = screenX - worldX * newScale;
        this.state.viewport.offsetY = screenY - worldY * newScale;

        this.updateZoomDisplay();
        this.render();
    },

    updateZoomDisplay() {
        const zoomLevel = document.getElementById('zoomLevel');
        if (zoomLevel) {
            zoomLevel.textContent = Math.round(this.state.viewport.scale * 100) + '%';
        }
    },

    // ========== CALIBRATION ==========

    startCalibration() {
        const distanceInput = document.getElementById('calibrationDistance');
        const unitSelect = document.getElementById('calibrationUnit');
        const distance = parseFloat(distanceInput.value);

        if (!distance || distance <= 0) {
            this.updateStatus('Error: Please enter a valid distance');
            return;
        }

        this.state.calibration.isCalibrating = true;
        this.state.calibration.point1 = null;
        this.state.calibration.point2 = null;
        this.state.calibration.knownDistance = distance;
        this.state.calibration.unit = unitSelect ? unitSelect.value : 'feet';

        this.canvas.style.cursor = 'crosshair';
        this.updateStatus('Calibration: Click first point on floor plan');
    },

    completeCalibration() {
        const { point1, point2, knownDistance } = this.state.calibration;

        if (!point1 || !point2 || !knownDistance) return;

        const dx = point2.x - point1.x;
        const dy = point2.y - point1.y;
        const pixelDistance = Math.sqrt(dx * dx + dy * dy);

        this.state.calibration.pixelsPerUnit = pixelDistance / knownDistance;
        this.state.calibration.isCalibrating = false;
        this.canvas.style.cursor = 'default';

        const unit = this.state.calibration.unit;
        this.updateStatus('Calibration complete: ' + knownDistance + ' ' + unit + ' = ' + pixelDistance.toFixed(1) + ' pixels');

        this.updateRulers();
        this.render();
    },

    // ========== RULERS ==========

    updateRulers() {
        if (!this.canvas) return;

        const canvasWidth = this.canvas.width;
        const canvasHeight = this.canvas.height;

        if (this.rulerTop) {
            this.rulerTop.style.width = canvasWidth + 'px';
            this.drawHorizontalRuler(this.rulerTop, canvasWidth);
        }

        if (this.rulerBottom) {
            this.rulerBottom.style.width = canvasWidth + 'px';
            this.drawHorizontalRuler(this.rulerBottom, canvasWidth);
        }

        if (this.rulerLeft) {
            this.rulerLeft.style.height = canvasHeight + 'px';
            this.drawVerticalRuler(this.rulerLeft, canvasHeight);
        }

        if (this.rulerRight) {
            this.rulerRight.style.height = canvasHeight + 'px';
            this.drawVerticalRuler(this.rulerRight, canvasHeight);
        }
    },

    drawHorizontalRuler(rulerElement, width) {
        if (!rulerElement) return;

        rulerElement.innerHTML = '';

        const unit = this.state.calibration.unit;
        const pixelsPerUnit = this.state.calibration.pixelsPerUnit || 50;

        let tickInterval = 1;
        if (pixelsPerUnit < 20) {
            tickInterval = 5;
        } else if (pixelsPerUnit < 10) {
            tickInterval = 10;
        }

        const tickSpacingPx = pixelsPerUnit * tickInterval;

        for (let x = 0; x < width; x += tickSpacingPx) {
            const tick = document.createElement('div');
            tick.className = 'rf-ruler-tick rf-ruler-tick-major';
            tick.style.position = 'absolute';
            tick.style.left = x + 'px';
            tick.style.bottom = '0';
            tick.style.width = '1px';
            tick.style.height = '8px';
            rulerElement.appendChild(tick);

            const label = document.createElement('div');
            label.className = 'rf-ruler-label';
            label.style.position = 'absolute';
            label.style.left = (x + 2) + 'px';
            label.style.bottom = '10px';
            const value = (x / pixelsPerUnit).toFixed(0);
            label.textContent = value + (this.state.calibration.pixelsPerUnit ? unit.charAt(0) : 'px');
            rulerElement.appendChild(label);

            for (let i = 1; i < 5; i++) {
                const minorX = x + (tickSpacingPx / 5) * i;
                if (minorX >= width) break;

                const minorTick = document.createElement('div');
                minorTick.className = 'rf-ruler-tick';
                minorTick.style.position = 'absolute';
                minorTick.style.left = minorX + 'px';
                minorTick.style.bottom = '0';
                minorTick.style.width = '1px';
                minorTick.style.height = '4px';
                rulerElement.appendChild(minorTick);
            }
        }
    },

    drawVerticalRuler(rulerElement, height) {
        if (!rulerElement) return;

        rulerElement.innerHTML = '';

        const unit = this.state.calibration.unit;
        const pixelsPerUnit = this.state.calibration.pixelsPerUnit || 50;

        let tickInterval = 1;
        if (pixelsPerUnit < 20) {
            tickInterval = 5;
        } else if (pixelsPerUnit < 10) {
            tickInterval = 10;
        }

        const tickSpacingPx = pixelsPerUnit * tickInterval;

        for (let y = 0; y < height; y += tickSpacingPx) {
            const tick = document.createElement('div');
            tick.className = 'rf-ruler-tick rf-ruler-tick-major';
            tick.style.position = 'absolute';
            tick.style.top = y + 'px';
            tick.style.right = '0';
            tick.style.height = '1px';
            tick.style.width = '8px';
            rulerElement.appendChild(tick);

            const label = document.createElement('div');
            label.className = 'rf-ruler-label';
            label.style.position = 'absolute';
            label.style.top = (y + 2) + 'px';
            label.style.right = '10px';
            const value = (y / pixelsPerUnit).toFixed(0);
            label.textContent = value + (this.state.calibration.pixelsPerUnit ? unit.charAt(0) : 'px');
            rulerElement.appendChild(label);

            for (let i = 1; i < 5; i++) {
                const minorY = y + (tickSpacingPx / 5) * i;
                if (minorY >= height) break;

                const minorTick = document.createElement('div');
                minorTick.className = 'rf-ruler-tick';
                minorTick.style.position = 'absolute';
                minorTick.style.top = minorY + 'px';
                minorTick.style.right = '0';
                minorTick.style.height = '1px';
                minorTick.style.width = '4px';
                rulerElement.appendChild(minorTick);
            }
        }
    },

    // ========== RENDERING ==========

    render() {
        const width = this.canvas.width;
        const height = this.canvas.height;

        // Clear canvas
        this.ctx.clearRect(0, 0, width, height);

        // Save context and apply transformations
        this.ctx.save();
        this.ctx.translate(this.state.viewport.offsetX, this.state.viewport.offsetY);
        this.ctx.scale(this.state.viewport.scale, this.state.viewport.scale);

        // Draw grid background
        this.ctx.strokeStyle = 'rgba(100, 100, 100, 0.2)';
        this.ctx.lineWidth = 1 / this.state.viewport.scale;

        const gridSize = 50;
        for (let x = 0; x < width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, height);
            this.ctx.stroke();
        }

        for (let y = 0; y < height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(width, y);
            this.ctx.stroke();
        }

        // Draw floor plan image
        if (this.state.floorPlan.image) {
            const img = this.state.floorPlan.image;
            const scale = this.state.floorPlan.scale;
            const offset = this.state.floorPlan.offset;

            const drawWidth = img.width * scale;
            const drawHeight = img.height * scale;

            this.ctx.save();
            this.ctx.globalAlpha = 0.85;
            this.ctx.drawImage(img, offset.x, offset.y, drawWidth, drawHeight);
            this.ctx.restore();
        }

        // Draw heatmap
        if (this.state.simulation.showHeatmap && this.state.surveyPoints.length >= 3) {
            this.drawHeatmap();
        }

        // Draw the walked route, then the survey points
        if (this.walk) this.walk.draw(this.ctx, this.state.viewport.scale);
        this.drawSurveyPoints();

        // Draw calibration points and line
        this.drawCalibration();

        this.ctx.restore();
    },

    drawSurveyPoints() {
        if (this.state.surveyPoints.length === 0) return;

        this.ctx.save();

        for (const point of this.state.surveyPoints) {
            const isSelected = this.state.selectedPoint && this.state.selectedPoint.id === point.id;
            const quality = this.getSignalQuality(point.signalDbm);
            const colorMap = { good: '#28a745', medium: '#ffc107', poor: '#dc3545' };
            const color = colorMap[quality.class];

            // Readings from a walk are close together, so draw them as small dots
            if (point.walkId && !isSelected) {
                this.ctx.beginPath();
                this.ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
                this.ctx.fillStyle = color;
                this.ctx.fill();
                this.ctx.strokeStyle = '#ffffff';
                this.ctx.lineWidth = 1;
                this.ctx.stroke();
                continue;
            }

            // Draw point circle
            this.ctx.beginPath();
            this.ctx.arc(point.x, point.y, isSelected ? 12 : 10, 0, Math.PI * 2);
            this.ctx.fillStyle = color;
            this.ctx.fill();

            // Draw border
            this.ctx.strokeStyle = isSelected ? '#007bff' : '#ffffff';
            this.ctx.lineWidth = isSelected ? 3 : 2;
            this.ctx.stroke();

            // Draw signal value
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = 'bold 9px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(point.signalDbm, point.x, point.y);

            // Draw label below point
            this.ctx.fillStyle = '#ffffff';
            this.ctx.strokeStyle = '#000000';
            this.ctx.lineWidth = 2;
            this.ctx.font = '11px Arial';
            this.ctx.strokeText(point.label, point.x, point.y + 22);
            this.ctx.fillText(point.label, point.x, point.y + 22);
        }

        this.ctx.restore();
    },

    drawCalibration() {
        if (!this.state.calibration.point1) return;

        const p1 = this.state.calibration.point1;

        this.ctx.save();

        // Draw first point
        this.ctx.fillStyle = '#007bff';
        this.ctx.beginPath();
        this.ctx.arc(p1.x, p1.y, 6, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(p1.x, p1.y, 6, 0, Math.PI * 2);
        this.ctx.stroke();

        // Draw second point and line if exists
        if (this.state.calibration.point2) {
            const p2 = this.state.calibration.point2;

            this.ctx.fillStyle = '#007bff';
            this.ctx.beginPath();
            this.ctx.arc(p2.x, p2.y, 6, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(p2.x, p2.y, 6, 0, Math.PI * 2);
            this.ctx.stroke();

            // Draw calibration line
            this.ctx.strokeStyle = '#007bff';
            this.ctx.lineWidth = 2;
            this.ctx.setLineDash([5, 5]);
            this.ctx.beginPath();
            this.ctx.moveTo(p1.x, p1.y);
            this.ctx.lineTo(p2.x, p2.y);
            this.ctx.stroke();
            this.ctx.setLineDash([]);
        }

        this.ctx.restore();
    },

    updateStatus(message) {
        const statusText = document.getElementById('statusText');
        if (statusText) {
            statusText.textContent = message;
        }
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => WiFiSurveyTool.init());
} else {
    WiFiSurveyTool.init();
}
