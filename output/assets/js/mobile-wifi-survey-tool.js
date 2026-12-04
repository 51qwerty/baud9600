'use strict';

/**
 * Mobile WiFi Survey Tool
 * Simplified mobile-first WiFi site survey with bar-based signal input
 * Uses IDW interpolation for heatmap generation
 */

const MobileWiFiSurvey = {
    canvas: null,
    ctx: null,

    // Signal bar to dBm mapping (based on real-world iOS/Android thresholds)
    SIGNAL_MAP: {
        3: -50,   // Full signal - excellent
        2: -65,   // Good signal
        1: -75,   // Weak signal
        0: -85,   // Very weak
        '-1': -100 // No signal / dead zone
    },

    state: {
        floorPlan: {
            image: null,
            filename: null,
            originalWidth: 0,
            originalHeight: 0
        },
        calibration: {
            isCalibrating: false,
            step: 0, // 0 = not calibrating, 1 = waiting for point 1, 2 = waiting for point 2
            point1: null,
            point2: null,
            knownDistance: null,
            unit: 'feet',
            pixelsPerUnit: null
        },
        surveyPoints: [],
        pendingPoint: null,
        selectedSignal: null,
        viewport: {
            scale: 1.0,
            offsetX: 0,
            offsetY: 0,
            minScale: 0.25,
            maxScale: 5.0
        },
        touch: {
            lastTouchEnd: 0,
            initialPinchDistance: null,
            initialScale: null,
            isPinching: false,
            isPanning: false,
            lastPanX: 0,
            lastPanY: 0,
            tapTimeout: null
        },
        heatmap: {
            enabled: false,
            data: null,
            gridResolution: 20
        },
        ui: {
            showLegend: false
        }
    },

    // ========== INITIALIZATION ==========

    init() {
        console.log('Initializing Mobile WiFi Survey Tool...');

        this.canvas = document.getElementById('surveyCanvas');
        if (!this.canvas) {
            console.error('Canvas not found');
            return;
        }

        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();

        this.setupEventListeners();
        this.render();

        console.log('Mobile WiFi Survey Tool initialized');
    },

    resizeCanvas() {
        const wrapper = document.getElementById('canvasWrapper');
        if (!wrapper) return;

        const rect = wrapper.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;

        this.render();
    },

    setupEventListeners() {
        // Window resize
        window.addEventListener('resize', () => this.resizeCanvas());

        // File upload
        const uploadBtn = document.getElementById('uploadBtn');
        const fileInput = document.getElementById('fileInput');
        const changeFloorPlanBtn = document.getElementById('changeFloorPlanBtn');

        if (uploadBtn && fileInput) {
            uploadBtn.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
        }

        if (changeFloorPlanBtn && fileInput) {
            changeFloorPlanBtn.addEventListener('click', () => {
                this.closeSettingsPanel();
                fileInput.click();
            });
        }

        // Touch events on canvas
        this.canvas.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: false });
        this.canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
        this.canvas.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: false });

        // Mouse events for desktop testing
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        this.canvas.addEventListener('wheel', (e) => this.handleWheel(e), { passive: false });

        // Floating controls
        document.getElementById('zoomInBtn')?.addEventListener('click', () => this.zoomIn());
        document.getElementById('zoomOutBtn')?.addEventListener('click', () => this.zoomOut());
        document.getElementById('resetBtn')?.addEventListener('click', () => this.resetView());
        document.getElementById('heatmapBtn')?.addEventListener('click', () => this.toggleHeatmap());
        document.getElementById('calibrateBtn')?.addEventListener('click', () => this.openSettings());

        // Settings panel
        document.getElementById('settingsBtn')?.addEventListener('click', () => this.openSettings());
        document.getElementById('settingsCloseBtn')?.addEventListener('click', () => this.closeSettingsPanel());
        document.getElementById('settingsPanel')?.addEventListener('click', (e) => {
            if (e.target.id === 'settingsPanel') this.closeSettingsPanel();
        });

        // Calibration
        document.getElementById('startCalibrationBtn')?.addEventListener('click', () => this.startCalibration());
        document.getElementById('clearCalibrationBtn')?.addEventListener('click', () => this.clearCalibration());

        // Heatmap settings
        document.getElementById('gridResolution')?.addEventListener('input', (e) => {
            this.state.heatmap.gridResolution = parseInt(e.target.value);
            if (this.state.heatmap.enabled) {
                this.calculateHeatmap();
                this.render();
            }
        });

        // Legend toggle
        document.getElementById('showLegendToggle')?.addEventListener('click', () => this.toggleLegend());

        // Data management
        document.getElementById('exportBtn')?.addEventListener('click', () => this.exportData());
        document.getElementById('importBtn')?.addEventListener('click', () => {
            document.getElementById('importInput')?.click();
        });
        document.getElementById('importInput')?.addEventListener('change', (e) => this.importData(e));
        document.getElementById('clearAllBtn')?.addEventListener('click', () => this.clearAllPoints());

        // Points panel
        document.getElementById('pointsBtn')?.addEventListener('click', () => this.openPointsPanel());
        document.getElementById('pointsPanelCloseBtn')?.addEventListener('click', () => this.closePointsPanel());

        // Signal modal
        document.getElementById('modalCloseBtn')?.addEventListener('click', () => this.closeSignalModal());
        document.getElementById('modalCancelBtn')?.addEventListener('click', () => this.closeSignalModal());
        document.getElementById('modalSaveBtn')?.addEventListener('click', () => this.savePoint());

        // Signal buttons
        document.querySelectorAll('.signal-btn').forEach(btn => {
            btn.addEventListener('click', () => this.selectSignal(parseInt(btn.dataset.signal)));
        });

        // Close modals on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeSignalModal();
                this.closeSettingsPanel();
                this.closePointsPanel();
            }
        });
    },

    // ========== FILE HANDLING ==========

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp'];
        if (!validTypes.includes(file.type)) {
            this.showStatus('Please upload a PNG or JPG image', true);
            return;
        }

        this.showStatus('Loading floor plan...');

        const img = new Image();
        img.onload = () => {
            this.state.floorPlan.image = img;
            this.state.floorPlan.filename = file.name;
            this.state.floorPlan.originalWidth = img.width;
            this.state.floorPlan.originalHeight = img.height;

            // Fit image to canvas
            this.fitImageToCanvas();

            // Hide upload overlay
            document.getElementById('uploadOverlay')?.classList.add('hidden');

            this.showStatus('Floor plan loaded - tap to add points');
            this.render();
        };

        img.onerror = () => {
            this.showStatus('Failed to load image', true);
        };

        const reader = new FileReader();
        reader.onload = (e) => {
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);

        // Reset file input
        event.target.value = '';
    },

    fitImageToCanvas() {
        if (!this.state.floorPlan.image) return;

        const img = this.state.floorPlan.image;
        const canvasWidth = this.canvas.width;
        const canvasHeight = this.canvas.height;

        const scaleX = canvasWidth / img.width;
        const scaleY = canvasHeight / img.height;
        const scale = Math.min(scaleX, scaleY) * 0.9; // 90% to add padding

        this.state.viewport.scale = scale;
        this.state.viewport.offsetX = (canvasWidth - img.width * scale) / 2;
        this.state.viewport.offsetY = (canvasHeight - img.height * scale) / 2;

        this.updateZoomDisplay();
    },

    // ========== TOUCH HANDLING ==========

    handleTouchStart(event) {
        event.preventDefault();

        const touches = event.touches;

        if (touches.length === 2) {
            // Pinch start
            this.state.touch.isPinching = true;
            this.state.touch.isPanning = false;
            this.state.touch.initialPinchDistance = this.getTouchDistance(touches[0], touches[1]);
            this.state.touch.initialScale = this.state.viewport.scale;

            // Get center point for zoom
            this.state.touch.pinchCenterX = (touches[0].clientX + touches[1].clientX) / 2;
            this.state.touch.pinchCenterY = (touches[0].clientY + touches[1].clientY) / 2;
        } else if (touches.length === 1) {
            // Single touch - could be tap or pan
            this.state.touch.isPanning = true;
            this.state.touch.lastPanX = touches[0].clientX;
            this.state.touch.lastPanY = touches[0].clientY;
            this.state.touch.startX = touches[0].clientX;
            this.state.touch.startY = touches[0].clientY;
            this.state.touch.startTime = Date.now();
        }
    },

    handleTouchMove(event) {
        event.preventDefault();

        const touches = event.touches;

        if (this.state.touch.isPinching && touches.length === 2) {
            // Pinch zoom
            const currentDistance = this.getTouchDistance(touches[0], touches[1]);
            const scaleFactor = currentDistance / this.state.touch.initialPinchDistance;
            const newScale = Math.max(
                this.state.viewport.minScale,
                Math.min(this.state.viewport.maxScale, this.state.touch.initialScale * scaleFactor)
            );

            // Zoom toward pinch center
            const rect = this.canvas.getBoundingClientRect();
            const centerX = this.state.touch.pinchCenterX - rect.left;
            const centerY = this.state.touch.pinchCenterY - rect.top;

            const worldX = (centerX - this.state.viewport.offsetX) / this.state.viewport.scale;
            const worldY = (centerY - this.state.viewport.offsetY) / this.state.viewport.scale;

            this.state.viewport.scale = newScale;
            this.state.viewport.offsetX = centerX - worldX * newScale;
            this.state.viewport.offsetY = centerY - worldY * newScale;

            this.updateZoomDisplay();
            this.render();
        } else if (this.state.touch.isPanning && touches.length === 1) {
            // Pan
            const deltaX = touches[0].clientX - this.state.touch.lastPanX;
            const deltaY = touches[0].clientY - this.state.touch.lastPanY;

            this.state.viewport.offsetX += deltaX;
            this.state.viewport.offsetY += deltaY;

            this.state.touch.lastPanX = touches[0].clientX;
            this.state.touch.lastPanY = touches[0].clientY;

            this.render();
        }
    },

    handleTouchEnd(event) {
        event.preventDefault();

        // Check if this was a tap (quick, minimal movement)
        if (this.state.touch.isPanning && !this.state.touch.isPinching) {
            const endX = event.changedTouches[0].clientX;
            const endY = event.changedTouches[0].clientY;
            const deltaX = Math.abs(endX - this.state.touch.startX);
            const deltaY = Math.abs(endY - this.state.touch.startY);
            const elapsed = Date.now() - this.state.touch.startTime;

            // Tap detection: short duration and minimal movement
            if (elapsed < 300 && deltaX < 10 && deltaY < 10) {
                this.handleTap(endX, endY);
            }
        }

        // Reset touch state
        this.state.touch.isPinching = false;
        this.state.touch.isPanning = false;
        this.state.touch.initialPinchDistance = null;
    },

    getTouchDistance(touch1, touch2) {
        const dx = touch2.clientX - touch1.clientX;
        const dy = touch2.clientY - touch1.clientY;
        return Math.sqrt(dx * dx + dy * dy);
    },

    handleTap(screenX, screenY) {
        if (!this.state.floorPlan.image) {
            this.showStatus('Upload a floor plan first', true);
            return;
        }

        const pos = this.screenToWorld(screenX, screenY);

        // Check if in calibration mode
        if (this.state.calibration.isCalibrating) {
            this.handleCalibrationTap(pos.x, pos.y);
            return;
        }

        // Check if tapped on existing point
        for (const point of this.state.surveyPoints) {
            const dx = pos.x - point.x;
            const dy = pos.y - point.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance <= 20 / this.state.viewport.scale) {
                // Tapped on existing point - could show details or delete
                this.showStatus(`${point.label}: ${point.signalDbm} dBm`);
                return;
            }
        }

        // Add new point
        this.state.pendingPoint = { x: pos.x, y: pos.y };
        this.openSignalModal();
    },

    // ========== MOUSE HANDLING (for desktop testing) ==========

    handleMouseDown(event) {
        if (event.button === 0) {
            this.state.touch.isPanning = true;
            this.state.touch.lastPanX = event.clientX;
            this.state.touch.lastPanY = event.clientY;
            this.state.touch.startX = event.clientX;
            this.state.touch.startY = event.clientY;
            this.state.touch.startTime = Date.now();
        }
    },

    handleMouseMove(event) {
        if (this.state.touch.isPanning) {
            const deltaX = event.clientX - this.state.touch.lastPanX;
            const deltaY = event.clientY - this.state.touch.lastPanY;

            this.state.viewport.offsetX += deltaX;
            this.state.viewport.offsetY += deltaY;

            this.state.touch.lastPanX = event.clientX;
            this.state.touch.lastPanY = event.clientY;

            this.render();
        }
    },

    handleMouseUp(event) {
        if (this.state.touch.isPanning) {
            const deltaX = Math.abs(event.clientX - this.state.touch.startX);
            const deltaY = Math.abs(event.clientY - this.state.touch.startY);
            const elapsed = Date.now() - this.state.touch.startTime;

            if (elapsed < 300 && deltaX < 5 && deltaY < 5) {
                this.handleTap(event.clientX, event.clientY);
            }
        }

        this.state.touch.isPanning = false;
    },

    handleWheel(event) {
        event.preventDefault();

        const rect = this.canvas.getBoundingClientRect();
        const screenX = event.clientX - rect.left;
        const screenY = event.clientY - rect.top;

        const scaleFactor = event.deltaY < 0 ? 1.1 : 0.9;
        this.zoomAtPoint(screenX, screenY, scaleFactor);
    },

    // ========== COORDINATE CONVERSION ==========

    screenToWorld(screenX, screenY) {
        const rect = this.canvas.getBoundingClientRect();
        const canvasX = (screenX - rect.left) * (this.canvas.width / rect.width);
        const canvasY = (screenY - rect.top) * (this.canvas.height / rect.height);

        const worldX = (canvasX - this.state.viewport.offsetX) / this.state.viewport.scale;
        const worldY = (canvasY - this.state.viewport.offsetY) / this.state.viewport.scale;

        return { x: worldX, y: worldY };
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

    resetView() {
        this.fitImageToCanvas();
        this.render();
    },

    updateZoomDisplay() {
        const zoomPill = document.getElementById('zoomPill');
        if (zoomPill) {
            zoomPill.textContent = Math.round(this.state.viewport.scale * 100) + '%';
        }
    },

    // ========== SIGNAL MODAL ==========

    openSignalModal() {
        this.state.selectedSignal = null;
        document.querySelectorAll('.signal-btn').forEach(btn => btn.classList.remove('selected'));
        document.getElementById('pointLabel').value = '';
        document.getElementById('modalSaveBtn').disabled = true;
        document.getElementById('signalModal')?.classList.add('active');
    },

    closeSignalModal() {
        document.getElementById('signalModal')?.classList.remove('active');
        this.state.pendingPoint = null;
        this.state.selectedSignal = null;
    },

    selectSignal(signal) {
        this.state.selectedSignal = signal;

        // Update UI
        document.querySelectorAll('.signal-btn').forEach(btn => {
            btn.classList.toggle('selected', parseInt(btn.dataset.signal) === signal);
        });

        document.getElementById('modalSaveBtn').disabled = false;

        // Haptic feedback if supported
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    },

    savePoint() {
        if (!this.state.pendingPoint || this.state.selectedSignal === null) return;

        const signalDbm = this.SIGNAL_MAP[this.state.selectedSignal];
        const label = document.getElementById('pointLabel')?.value.trim() ||
            `Point ${this.state.surveyPoints.length + 1}`;

        const point = {
            id: 'point-' + Date.now(),
            x: this.state.pendingPoint.x,
            y: this.state.pendingPoint.y,
            signalBars: this.state.selectedSignal,
            signalDbm: signalDbm,
            label: label,
            timestamp: new Date().toISOString()
        };

        this.state.surveyPoints.push(point);
        this.closeSignalModal();
        this.updatePointsBadge();

        // Regenerate heatmap if enabled
        if (this.state.heatmap.enabled && this.state.surveyPoints.length >= 3) {
            this.calculateHeatmap();
        }

        this.render();
        this.showStatus(`Added: ${label} (${signalDbm} dBm)`);

        // Haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate([10, 50, 10]);
        }
    },

    // ========== HEATMAP ==========

    toggleHeatmap() {
        const btn = document.getElementById('heatmapBtn');

        if (this.state.surveyPoints.length < 3) {
            this.showStatus('Need at least 3 points for heatmap', true);
            return;
        }

        this.state.heatmap.enabled = !this.state.heatmap.enabled;
        btn?.classList.toggle('active', this.state.heatmap.enabled);

        if (this.state.heatmap.enabled) {
            this.calculateHeatmap();
            document.getElementById('legend')?.classList.remove('hidden');
        } else {
            document.getElementById('legend')?.classList.add('hidden');
        }

        this.render();
    },

    calculateHeatmap() {
        if (this.state.surveyPoints.length < 3) {
            this.state.heatmap.data = null;
            return;
        }

        const img = this.state.floorPlan.image;
        if (!img) return;

        const resolution = this.state.heatmap.gridResolution;
        const width = img.width;
        const height = img.height;
        const data = [];

        for (let y = 0; y < height; y += resolution) {
            for (let x = 0; x < width; x += resolution) {
                const signal = this.calculateIDW(x, y);
                if (signal !== null) {
                    data.push({ x, y, signal });
                }
            }
        }

        this.state.heatmap.data = data;
    },

    calculateIDW(x, y) {
        const points = this.state.surveyPoints;
        if (points.length === 0) return null;
        if (points.length === 1) return points[0].signalDbm;

        const power = 2; // IDW power parameter
        let numerator = 0;
        let denominator = 0;

        // Use calibrated real-world distances if available
        // This makes the RF model physically accurate - signal decay depends on real distance
        const pixelsPerUnit = this.state.calibration.pixelsPerUnit;

        for (const point of points) {
            const dx = x - point.x;
            const dy = y - point.y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            // Convert pixel distance to real-world distance if calibrated
            if (pixelsPerUnit) {
                distance = distance / pixelsPerUnit;
            }

            // Minimum distance threshold (in real units if calibrated, pixels otherwise)
            const minDistance = pixelsPerUnit ? 0.1 : 1;
            if (distance < minDistance) {
                return point.signalDbm;
            }

            const weight = 1 / Math.pow(distance, power);
            numerator += weight * point.signalDbm;
            denominator += weight;
        }

        return denominator === 0 ? null : numerator / denominator;
    },

    signalToColor(signalDbm) {
        // Map signal to color: -50 (green) to -100 (red)
        const minSignal = -100;
        const maxSignal = -50;

        const clamped = Math.max(minSignal, Math.min(maxSignal, signalDbm));
        const normalized = (clamped - minSignal) / (maxSignal - minSignal);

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

        return `rgba(${r}, ${g}, ${b}, 0.5)`;
    },

    // ========== CALIBRATION ==========

    startCalibration() {
        const distanceInput = document.getElementById('calibrationDistance');
        const unitSelect = document.getElementById('calibrationUnit');

        const distance = parseFloat(distanceInput?.value);
        if (!distance || distance <= 0) {
            this.showStatus('Enter a valid distance first', true);
            return;
        }

        // Clear any existing calibration before starting new one
        this.state.calibration.pixelsPerUnit = null;
        this.state.calibration.isCalibrating = true;
        this.state.calibration.step = 1;
        this.state.calibration.point1 = null;
        this.state.calibration.point2 = null;
        this.state.calibration.knownDistance = distance;
        this.state.calibration.unit = unitSelect?.value || 'feet';

        // Invalidate heatmap data - forces fresh calculation with new calibration
        this.state.heatmap.data = null;

        this.closeSettingsPanel();
        this.showStatus('Tap the FIRST point of your known distance');
        this.render();
    },

    handleCalibrationTap(x, y) {
        if (this.state.calibration.step === 1) {
            this.state.calibration.point1 = { x, y };
            this.state.calibration.step = 2;
            this.showStatus('Tap the SECOND point of your known distance');
            this.render();
        } else if (this.state.calibration.step === 2) {
            this.state.calibration.point2 = { x, y };
            this.completeCalibration();
        }
    },

    completeCalibration() {
        const { point1, point2, knownDistance, unit } = this.state.calibration;

        const dx = point2.x - point1.x;
        const dy = point2.y - point1.y;
        const pixelDistance = Math.sqrt(dx * dx + dy * dy);

        this.state.calibration.pixelsPerUnit = pixelDistance / knownDistance;
        this.state.calibration.isCalibrating = false;
        this.state.calibration.step = 0;

        // Update UI to show calibration status
        this.updateCalibrationUI();

        // Always recalculate heatmap with new calibration when we have enough points
        // This ensures RF model uses the updated real-world distances
        if (this.state.surveyPoints.length >= 3) {
            this.calculateHeatmap();
        }

        this.showStatus(`Calibrated: ${knownDistance} ${unit} = ${pixelDistance.toFixed(1)}px`);
        this.render();
    },

    clearCalibration() {
        this.state.calibration.point1 = null;
        this.state.calibration.point2 = null;
        this.state.calibration.pixelsPerUnit = null;
        this.state.calibration.knownDistance = null;
        this.state.calibration.isCalibrating = false;
        this.state.calibration.step = 0;

        // Invalidate heatmap data to force fresh calculation
        this.state.heatmap.data = null;

        // Update UI
        this.updateCalibrationUI();

        // Always recalculate heatmap without calibration (back to pixel-based distances)
        if (this.state.surveyPoints.length >= 3) {
            this.calculateHeatmap();
        }

        this.showStatus('Calibration cleared');
        this.render();
    },

    updateCalibrationUI() {
        const statusRow = document.getElementById('calibrationStatus');
        const statusValue = document.getElementById('calibrationValue');
        const clearBtn = document.getElementById('clearCalibrationBtn');

        if (this.state.calibration.pixelsPerUnit) {
            const ppu = this.state.calibration.pixelsPerUnit;
            const unit = this.state.calibration.unit;
            const distance = this.state.calibration.knownDistance;

            if (statusRow) statusRow.style.display = 'flex';
            if (statusValue) statusValue.textContent = `${ppu.toFixed(2)} px/${unit.slice(0, -1)}`;
            if (clearBtn) clearBtn.style.display = 'block';
        } else {
            if (statusRow) statusRow.style.display = 'none';
            if (clearBtn) clearBtn.style.display = 'none';
        }
    },

    // ========== POINTS MANAGEMENT ==========

    updatePointsBadge() {
        const badge = document.getElementById('pointsBadge');
        if (badge) {
            badge.textContent = this.state.surveyPoints.length;
        }
    },

    openPointsPanel() {
        this.updatePointsList();
        document.getElementById('pointsPanel')?.classList.add('active');
        document.getElementById('panelBackdrop').style.display = 'block';
    },

    closePointsPanel() {
        document.getElementById('pointsPanel')?.classList.remove('active');
        document.getElementById('panelBackdrop').style.display = 'none';
    },

    updatePointsList() {
        const list = document.getElementById('pointsList');
        if (!list) return;

        if (this.state.surveyPoints.length === 0) {
            list.innerHTML = '<div class="points-empty">No points added yet.<br>Tap on the map to add survey points.</div>';
            return;
        }

        let html = '';
        for (const point of this.state.surveyPoints) {
            const color = this.getSignalColor(point.signalDbm);
            html += `
                <div class="point-item" data-id="${point.id}">
                    <div class="point-indicator" style="background: ${color};"></div>
                    <div class="point-info">
                        <div class="point-label">${point.label}</div>
                        <div class="point-signal">${point.signalDbm} dBm (${point.signalBars} bars)</div>
                    </div>
                    <button class="point-delete" onclick="MobileWiFiSurvey.deletePoint('${point.id}')">&times;</button>
                </div>
            `;
        }

        list.innerHTML = html;
    },

    deletePoint(pointId) {
        this.state.surveyPoints = this.state.surveyPoints.filter(p => p.id !== pointId);
        this.updatePointsBadge();
        this.updatePointsList();

        if (this.state.heatmap.enabled) {
            if (this.state.surveyPoints.length >= 3) {
                this.calculateHeatmap();
            } else {
                this.state.heatmap.data = null;
                this.state.heatmap.enabled = false;
                document.getElementById('heatmapBtn')?.classList.remove('active');
                document.getElementById('legend')?.classList.add('hidden');
            }
        }

        this.render();
        this.showStatus('Point deleted');
    },

    clearAllPoints() {
        if (this.state.surveyPoints.length === 0) return;

        if (confirm('Delete all survey points?')) {
            this.state.surveyPoints = [];
            this.state.heatmap.data = null;
            this.state.heatmap.enabled = false;
            document.getElementById('heatmapBtn')?.classList.remove('active');
            document.getElementById('legend')?.classList.add('hidden');
            this.updatePointsBadge();
            this.closeSettingsPanel();
            this.render();
            this.showStatus('All points cleared');
        }
    },

    getSignalColor(signalDbm) {
        if (signalDbm >= -50) return '#4ade80';
        if (signalDbm >= -65) return '#a3e635';
        if (signalDbm >= -75) return '#facc15';
        if (signalDbm >= -85) return '#fb923c';
        return '#f87171';
    },

    // ========== SETTINGS ==========

    openSettings() {
        this.updateCalibrationUI();
        document.getElementById('settingsPanel')?.classList.add('active');
    },

    closeSettingsPanel() {
        document.getElementById('settingsPanel')?.classList.remove('active');
    },

    toggleLegend() {
        const toggle = document.getElementById('showLegendToggle');
        const legend = document.getElementById('legend');
        this.state.ui.showLegend = !this.state.ui.showLegend;
        toggle?.classList.toggle('active', this.state.ui.showLegend);

        if (this.state.ui.showLegend) {
            legend?.classList.remove('hidden');
        } else {
            legend?.classList.add('hidden');
        }
    },

    // ========== EXPORT/IMPORT ==========

    exportData() {
        if (this.state.surveyPoints.length === 0) {
            this.showStatus('No data to export', true);
            return;
        }

        const exportData = {
            version: '1.0',
            tool: 'Mobile WiFi Survey',
            exportDate: new Date().toISOString(),
            calibration: this.state.calibration.pixelsPerUnit ? {
                pixelsPerUnit: this.state.calibration.pixelsPerUnit,
                unit: this.state.calibration.unit
            } : null,
            floorPlan: this.state.floorPlan.filename ? {
                filename: this.state.floorPlan.filename,
                width: this.state.floorPlan.originalWidth,
                height: this.state.floorPlan.originalHeight
            } : null,
            surveyPoints: this.state.surveyPoints
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });

        // Try Web Share API first (mobile-friendly)
        if (navigator.share && navigator.canShare) {
            const file = new File([blob], `wifi-survey-${Date.now()}.json`, { type: 'application/json' });
            if (navigator.canShare({ files: [file] })) {
                navigator.share({
                    files: [file],
                    title: 'WiFi Survey Data'
                }).catch(() => {
                    // Fallback to download
                    this.downloadFile(blob);
                });
                return;
            }
        }

        // Fallback to download
        this.downloadFile(blob);
    },

    downloadFile(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `wifi-survey-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.showStatus('Survey exported');
        this.closeSettingsPanel();
    },

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);

                if (!data.surveyPoints || !Array.isArray(data.surveyPoints)) {
                    throw new Error('Invalid survey data');
                }

                // Import calibration if present
                if (data.calibration && !this.state.calibration.pixelsPerUnit) {
                    this.state.calibration.pixelsPerUnit = data.calibration.pixelsPerUnit;
                    this.state.calibration.unit = data.calibration.unit || 'feet';
                }

                // Merge or replace
                const merge = this.state.surveyPoints.length > 0 &&
                    confirm('Merge with existing points? (Cancel to replace)');

                if (!merge) {
                    this.state.surveyPoints = [];
                }

                // Add imported points with new IDs
                for (const point of data.surveyPoints) {
                    this.state.surveyPoints.push({
                        ...point,
                        id: 'point-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
                    });
                }

                this.updatePointsBadge();

                if (this.state.heatmap.enabled && this.state.surveyPoints.length >= 3) {
                    this.calculateHeatmap();
                }

                this.render();
                this.showStatus(`Imported ${data.surveyPoints.length} points`);
                this.closeSettingsPanel();
            } catch (error) {
                this.showStatus('Failed to import: ' + error.message, true);
            }
        };

        reader.readAsText(file);
        event.target.value = '';
    },

    // ========== RENDERING ==========

    render() {
        const width = this.canvas.width;
        const height = this.canvas.height;

        // Clear
        this.ctx.fillStyle = '#0f0f23';
        this.ctx.fillRect(0, 0, width, height);

        // Apply viewport transform
        this.ctx.save();
        this.ctx.translate(this.state.viewport.offsetX, this.state.viewport.offsetY);
        this.ctx.scale(this.state.viewport.scale, this.state.viewport.scale);

        // Draw floor plan
        if (this.state.floorPlan.image) {
            this.ctx.globalAlpha = 0.9;
            this.ctx.drawImage(this.state.floorPlan.image, 0, 0);
            this.ctx.globalAlpha = 1;
        }

        // Draw heatmap
        if (this.state.heatmap.enabled && this.state.heatmap.data) {
            this.drawHeatmap();
        }

        // Draw survey points
        this.drawSurveyPoints();

        // Draw calibration markers (during calibration AND after completion to show reference)
        if (this.state.calibration.point1) {
            this.drawCalibrationMarkers();
        }

        this.ctx.restore();
    },

    drawHeatmap() {
        const resolution = this.state.heatmap.gridResolution;

        for (const point of this.state.heatmap.data) {
            this.ctx.fillStyle = this.signalToColor(point.signal);
            this.ctx.fillRect(point.x, point.y, resolution, resolution);
        }
    },

    drawSurveyPoints() {
        for (const point of this.state.surveyPoints) {
            const color = this.getSignalColor(point.signalDbm);

            // Outer circle
            this.ctx.beginPath();
            this.ctx.arc(point.x, point.y, 14, 0, Math.PI * 2);
            this.ctx.fillStyle = color;
            this.ctx.fill();

            // Border
            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            // Signal value text
            this.ctx.fillStyle = '#000';
            this.ctx.font = 'bold 10px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(point.signalDbm, point.x, point.y);

            // Label
            this.ctx.fillStyle = '#fff';
            this.ctx.strokeStyle = '#000';
            this.ctx.lineWidth = 3;
            this.ctx.font = '12px Arial';
            this.ctx.strokeText(point.label, point.x, point.y + 24);
            this.ctx.fillText(point.label, point.x, point.y + 24);
        }
    },

    drawCalibrationMarkers() {
        const { point1, point2 } = this.state.calibration;

        // Draw point 1
        if (point1) {
            this.ctx.beginPath();
            this.ctx.arc(point1.x, point1.y, 10, 0, Math.PI * 2);
            this.ctx.fillStyle = '#4361ee';
            this.ctx.fill();
            this.ctx.strokeStyle = '#fff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            this.ctx.fillStyle = '#fff';
            this.ctx.font = 'bold 12px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText('1', point1.x, point1.y);
        }

        // Draw point 2 and line
        if (point2) {
            // Line
            this.ctx.beginPath();
            this.ctx.moveTo(point1.x, point1.y);
            this.ctx.lineTo(point2.x, point2.y);
            this.ctx.strokeStyle = '#4361ee';
            this.ctx.lineWidth = 2;
            this.ctx.setLineDash([5, 5]);
            this.ctx.stroke();
            this.ctx.setLineDash([]);

            // Point 2
            this.ctx.beginPath();
            this.ctx.arc(point2.x, point2.y, 10, 0, Math.PI * 2);
            this.ctx.fillStyle = '#4361ee';
            this.ctx.fill();
            this.ctx.strokeStyle = '#fff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            this.ctx.fillStyle = '#fff';
            this.ctx.font = 'bold 12px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText('2', point2.x, point2.y);
        }
    },

    // ========== STATUS MESSAGES ==========

    showStatus(message, isWarning = false) {
        const pill = document.getElementById('statusPill');
        if (pill) {
            pill.textContent = message;
            pill.classList.toggle('warning', isWarning);

            // Auto-hide after 3 seconds
            setTimeout(() => {
                if (pill.textContent === message) {
                    pill.textContent = this.state.floorPlan.image ?
                        `${this.state.surveyPoints.length} points` :
                        'Upload a floor plan to begin';
                    pill.classList.remove('warning');
                }
            }, 3000);
        }
    }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => MobileWiFiSurvey.init());
} else {
    MobileWiFiSurvey.init();
}
