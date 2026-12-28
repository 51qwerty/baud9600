'use strict';

/**
 * RF Tool - Nested Table Implementation
 * Floor plan displays in center cell with rulers around it
 */

const RFTool = {
    canvas: null,
    ctx: null,
    rulerTop: null,
    rulerLeft: null,
    rulerRight: null,
    rulerBottom: null,
    hardwareDatabase: null,
    wallMaterials: null,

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
        materials: null,
        selectedMaterial: 'drywall',
        accessPoints: [],
        walls: [],
        wallDrawing: {
            isActive: false,
            startPoint: null,
            previewEnd: null,
            currentMaterial: 'drywall',
            continuousMode: false,
            snapToEndpoints: true,
            snapDistance: 10,  // pixels
            snapPreview: null,  // Store snap point for visual feedback when drawing
            hoverSnapPoint: null  // Store snap point when hovering (even when not drawing)
        },
        selectedAP: null,
        selectedWall: null,
        selectedWalls: [],  // Array of selected wall IDs
        wallClipboard: null,  // Copied walls for paste operation
        isDraggingWalls: false,  // True when dragging selected walls
        wallDragStart: null,  // Starting position for wall drag
        wallSelectionMode: false,  // Toggle between drawing and selection mode in wall mode
        isDraggingAP: false,
        draggedAP: null,
        simulation: {
            showHeatmap: false,
            gridResolution: 20,
            minSignal: -85,
            heatmapData: null
        },
        viewport: {
            scale: 1.0,        // Zoom level (1.0 = 100%, 2.0 = 200%, etc.)
            offsetX: 0,        // Pan offset X
            offsetY: 0,        // Pan offset Y
            minScale: 0.1,     // Minimum zoom (10%)
            maxScale: 10.0,    // Maximum zoom (1000%)
            isPanning: false,  // Currently panning
            panStartX: 0,      // Pan start position
            panStartY: 0
        }
    },

    init() {
        console.log('Initializing RF Modeling Tool (Nested Table Layout)...');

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
        this.loadMaterials();
        this.loadHardwareDatabase();
        this.render();

        console.log('RF Tool initialized successfully');
    },

    setupEventListeners() {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('floorPlanInput');
        const calibrationBtn = document.getElementById('startCalibrationBtn');
        const calibrationDistance = document.getElementById('calibrationDistance');
        const calibrationUnit = document.getElementById('calibrationUnit');

        if (uploadArea) {
            uploadArea.addEventListener('click', () => {
                if (fileInput) fileInput.click();
            });
        }

        if (fileInput) {
            fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
        }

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

        // Simulation controls
        const showHeatmap = document.getElementById('showHeatmap');
        const regenerateHeatmapBtn = document.getElementById('regenerateHeatmapBtn');
        const gridResolution = document.getElementById('gridResolution');
        const gridResValue = document.getElementById('gridResValue');
        const minSignal = document.getElementById('minSignal');
        const minSignalValue = document.getElementById('minSignalValue');

        if (showHeatmap) {
            showHeatmap.addEventListener('change', () => {
                this.state.simulation.showHeatmap = showHeatmap.checked;
                if (showHeatmap.checked) {
                    this.calculateHeatmap();
                } else {
                    this.state.simulation.heatmapData = null;
                }
                this.render();
            });
        }

        if (regenerateHeatmapBtn) {
            regenerateHeatmapBtn.addEventListener('click', () => {
                this.refreshHeatmap();
                this.updateStatus('Heatmap regenerated');
            });
        }

        if (gridResolution) {
            gridResolution.addEventListener('input', () => {
                this.state.simulation.gridResolution = parseInt(gridResolution.value);
                if (gridResValue) gridResValue.textContent = gridResolution.value;
                if (this.state.simulation.showHeatmap) {
                    this.calculateHeatmap();
                    this.render();
                }
            });
        }

        if (minSignal) {
            minSignal.addEventListener('input', () => {
                this.state.simulation.minSignal = parseInt(minSignal.value);
                if (minSignalValue) minSignalValue.textContent = minSignal.value;
                if (this.state.simulation.showHeatmap) {
                    this.render();
                }
            });
        }

        // Wall drawing options
        const continuousDrawing = document.getElementById('continuousDrawing');
        const snapToEndpoints = document.getElementById('snapToEndpoints');

        if (continuousDrawing) {
            continuousDrawing.addEventListener('change', () => {
                this.state.wallDrawing.continuousMode = continuousDrawing.checked;
            });
        }

        if (snapToEndpoints) {
            snapToEndpoints.addEventListener('change', () => {
                this.state.wallDrawing.snapToEndpoints = snapToEndpoints.checked;
            });
        }

        // Wall selection mode
        const wallSelectionMode = document.getElementById('wallSelectionMode');
        const copyWallsBtn = document.getElementById('copyWallsBtn');
        const pasteWallsBtn = document.getElementById('pasteWallsBtn');
        const deleteWallsBtn = document.getElementById('deleteWallsBtn');

        if (wallSelectionMode) {
            wallSelectionMode.addEventListener('change', () => {
                this.state.wallSelectionMode = wallSelectionMode.checked;
                if (!wallSelectionMode.checked) {
                    // Clear selection when exiting selection mode
                    this.clearWallSelection();
                }
                this.updateStatus(wallSelectionMode.checked ? 'Wall Selection Mode - Click walls to select' : 'Wall Drawing Mode');
                this.render();
            });
        }

        if (copyWallsBtn) {
            copyWallsBtn.addEventListener('click', () => this.copySelectedWalls());
        }

        if (pasteWallsBtn) {
            pasteWallsBtn.addEventListener('click', () => this.pasteWalls());
        }

        if (deleteWallsBtn) {
            deleteWallsBtn.addEventListener('click', () => this.deleteSelectedWalls());
        }

        // View controls (zoom/pan)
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

        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        this.canvas.addEventListener('contextmenu', (e) => this.handleRightClick(e));

        // Drag and drop for AP placement
        this.canvas.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
        });

        this.canvas.addEventListener('drop', (e) => this.handleCanvasDrop(e));

        // Mouse wheel for zooming
        this.canvas.addEventListener('wheel', (e) => this.handleWheel(e), { passive: false });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
        document.addEventListener('keyup', (e) => this.handleKeyUp(e));

        window.addEventListener('resize', () => {
            this.updateRulers();
        });
    },

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];
        if (!validTypes.includes(file.type)) {
            this.updateStatus('Error: Invalid file type. Please upload PNG, JPG, or PDF');
            return;
        }

        this.updateStatus('Loading floor plan...');

        const img = new Image();
        img.onload = () => {
            console.log('Floor plan image loaded:', img.width, 'x', img.height);

            this.state.floorPlan.image = img;
            this.state.floorPlan.filename = file.name;

            // Resize canvas to fit image (or scale down if too large)
            const maxWidth = 1200;
            const maxHeight = 800;

            if (img.width <= maxWidth && img.height <= maxHeight) {
                // Image fits, use actual size
                this.canvas.width = img.width;
                this.canvas.height = img.height;
                this.state.floorPlan.scale = 1.0;
                this.state.floorPlan.offset = { x: 0, y: 0 };
            } else {
                // Scale down to fit
                const scaleX = maxWidth / img.width;
                const scaleY = maxHeight / img.height;
                const scale = Math.min(scaleX, scaleY);

                this.canvas.width = Math.floor(img.width * scale);
                this.canvas.height = Math.floor(img.height * scale);
                this.state.floorPlan.scale = scale;
                this.state.floorPlan.offset = { x: 0, y: 0 };
            }

            // Update rulers to match new canvas size
            this.updateRulers();

            // Show hardware section
            const hardwareSection = document.getElementById('hardwareSection');
            if (hardwareSection) {
                hardwareSection.style.display = 'block';
            }

            // Draw the image
            this.render();

            this.updateStatus('Floor plan loaded: ' + file.name + ' (' + img.width + 'x' + img.height + ')');
        };

        img.onerror = () => {
            console.error('Failed to load image');
            this.updateStatus('Error: Failed to load image');
        };

        const reader = new FileReader();
        reader.onload = (e) => {
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    },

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

        // Update rulers with calibrated scale
        this.updateRulers();

        this.render();
    },

    updateRulers() {
        if (!this.canvas) return;

        const canvasWidth = this.canvas.width;
        const canvasHeight = this.canvas.height;

        console.log('Updating rulers for canvas size:', canvasWidth, 'x', canvasHeight);

        // Set ruler dimensions to match canvas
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

        // Determine tick spacing
        let tickInterval = 1;
        if (pixelsPerUnit < 20) {
            tickInterval = 5;
        } else if (pixelsPerUnit < 10) {
            tickInterval = 10;
        }

        const tickSpacingPx = pixelsPerUnit * tickInterval;

        // Draw major ticks and labels
        for (let x = 0; x < width; x += tickSpacingPx) {
            const tick = document.createElement('div');
            tick.className = 'rf-ruler-tick rf-ruler-tick-major';
            tick.style.position = 'absolute';
            tick.style.left = x + 'px';
            tick.style.bottom = '0';
            tick.style.width = '1px';
            tick.style.height = '8px';
            rulerElement.appendChild(tick);

            // Add label
            const label = document.createElement('div');
            label.className = 'rf-ruler-label';
            label.style.position = 'absolute';
            label.style.left = (x + 2) + 'px';
            label.style.bottom = '10px';
            const value = (x / pixelsPerUnit).toFixed(0);
            label.textContent = value + (this.state.calibration.pixelsPerUnit ? unit.charAt(0) : 'px');
            rulerElement.appendChild(label);

            // Add minor ticks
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

        // Determine tick spacing
        let tickInterval = 1;
        if (pixelsPerUnit < 20) {
            tickInterval = 5;
        } else if (pixelsPerUnit < 10) {
            tickInterval = 10;
        }

        const tickSpacingPx = pixelsPerUnit * tickInterval;

        // Draw major ticks and labels
        for (let y = 0; y < height; y += tickSpacingPx) {
            const tick = document.createElement('div');
            tick.className = 'rf-ruler-tick rf-ruler-tick-major';
            tick.style.position = 'absolute';
            tick.style.top = y + 'px';
            tick.style.right = '0';
            tick.style.height = '1px';
            tick.style.width = '8px';
            rulerElement.appendChild(tick);

            // Add label
            const label = document.createElement('div');
            label.className = 'rf-ruler-label';
            label.style.position = 'absolute';
            label.style.top = (y + 2) + 'px';
            label.style.right = '10px';
            const value = (y / pixelsPerUnit).toFixed(0);
            label.textContent = value + (this.state.calibration.pixelsPerUnit ? unit.charAt(0) : 'px');
            rulerElement.appendChild(label);

            // Add minor ticks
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

    /**
     * Convert screen coordinates to canvas coordinates
     * Accounts for zoom and pan transformations
     */
    screenToCanvas(screenX, screenY) {
        const rect = this.canvas.getBoundingClientRect();
        const x = screenX - rect.left;
        const y = screenY - rect.top;

        // Convert to canvas pixel coordinates
        const canvasX = (x / rect.width) * this.canvas.width;
        const canvasY = (y / rect.height) * this.canvas.height;

        // Apply inverse zoom and pan transformation
        const worldX = (canvasX - this.state.viewport.offsetX) / this.state.viewport.scale;
        const worldY = (canvasY - this.state.viewport.offsetY) / this.state.viewport.scale;

        return { x: worldX, y: worldY };
    },

    /**
     * Update zoom level display
     */
    updateZoomDisplay() {
        const zoomLevel = document.getElementById('zoomLevel');
        if (zoomLevel) {
            zoomLevel.textContent = Math.round(this.state.viewport.scale * 100) + '%';
        }
    },

    handleMouseMove(event) {
        // Handle panning
        if (this.state.viewport.isPanning) {
            const rect = this.canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const canvasX = (x / rect.width) * this.canvas.width;
            const canvasY = (y / rect.height) * this.canvas.height;

            const deltaX = canvasX - this.state.viewport.panStartX;
            const deltaY = canvasY - this.state.viewport.panStartY;

            this.state.viewport.offsetX += deltaX;
            this.state.viewport.offsetY += deltaY;

            this.state.viewport.panStartX = canvasX;
            this.state.viewport.panStartY = canvasY;

            this.render();
            return;
        }

        // Convert to world coordinates (accounting for zoom/pan)
        const pos = this.screenToCanvas(event.clientX, event.clientY);
        const canvasX = pos.x;
        const canvasY = pos.y;

        // Track mouse position for paste operations
        this.lastMouseX = canvasX;
        this.lastMouseY = canvasY;

        const posDisplay = document.getElementById('cursorPosition');
        if (posDisplay) {
            let displayText = '';

            if (this.state.calibration.pixelsPerUnit) {
                const realX = canvasX / this.state.calibration.pixelsPerUnit;
                const realY = canvasY / this.state.calibration.pixelsPerUnit;
                const unit = this.state.calibration.unit;
                displayText = 'X: ' + realX.toFixed(2) + unit + ', Y: ' + realY.toFixed(2) + unit;
            } else {
                displayText = 'X: ' + Math.round(canvasX) + 'px, Y: ' + Math.round(canvasY) + 'px';
            }

            // Show signal strength at cursor position if heatmap is enabled
            if (this.state.simulation.showHeatmap && this.state.accessPoints.length > 0) {
                const signal = this.calculateSignalAtPoint(canvasX, canvasY);
                if (signal !== null) {
                    displayText += ' | Signal: ' + signal.toFixed(1) + ' dBm';
                }
            }

            posDisplay.textContent = displayText;
        }

        // Handle AP dragging
        if (this.state.isDraggingAP && this.state.draggedAP) {
            this.state.draggedAP.x = canvasX;
            this.state.draggedAP.y = canvasY;
            this.render();
            return;
        }

        // Handle wall dragging
        if (this.state.isDraggingWalls) {
            this.updateDraggingWalls(canvasX, canvasY);
            return;
        }

        // Always check for snap points when snap is enabled (show indicator on hover)
        if (this.state.wallDrawing.snapToEndpoints && this.state.walls.length > 0) {
            const snapPoint = this.findNearestWallEndpoint(canvasX, canvasY);
            this.state.wallDrawing.hoverSnapPoint = snapPoint;
        } else {
            this.state.wallDrawing.hoverSnapPoint = null;
        }

        // Update wall drawing preview with snapping
        if (this.state.wallDrawing.isActive && this.state.wallDrawing.startPoint) {
            const snapPoint = this.findNearestWallEndpoint(canvasX, canvasY);
            if (snapPoint) {
                this.state.wallDrawing.previewEnd = { x: snapPoint.x, y: snapPoint.y };
                this.state.wallDrawing.snapPreview = snapPoint; // Store for visual feedback
            } else {
                this.state.wallDrawing.previewEnd = { x: canvasX, y: canvasY };
                this.state.wallDrawing.snapPreview = null;
            }
            this.render();
        } else if (this.state.wallDrawing.hoverSnapPoint) {
            // Re-render to show hover snap indicator even when not actively drawing
            this.render();
        }
    },

    handleMouseDown(event) {
        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const screenCanvasX = (x / rect.width) * this.canvas.width;
        const screenCanvasY = (y / rect.height) * this.canvas.height;

        // Check for panning (middle mouse button or space + left mouse)
        if (event.button === 1 || (event.button === 0 && event.shiftKey)) {
            this.state.viewport.isPanning = true;
            this.state.viewport.panStartX = screenCanvasX;
            this.state.viewport.panStartY = screenCanvasY;
            this.canvas.style.cursor = 'grabbing';
            event.preventDefault();
            return;
        }

        // Convert to world coordinates (accounting for zoom/pan)
        const pos = this.screenToCanvas(event.clientX, event.clientY);
        const canvasX = pos.x;
        const canvasY = pos.y;

        // Priority 1: Calibration mode
        if (this.state.calibration.isCalibrating) {
            if (!this.state.calibration.point1) {
                this.state.calibration.point1 = { x: canvasX, y: canvasY };
                this.updateStatus('Calibration: Click second point');
                this.render();
            } else if (!this.state.calibration.point2) {
                this.state.calibration.point2 = { x: canvasX, y: canvasY };
                this.completeCalibration();
            }
            return;
        }

        // Priority 2: Wall drawing mode
        if (this.state.wallDrawing.isActive) {
            this.handleWallDrawingClick(canvasX, canvasY, event);
            return;
        }

        // Priority 3: Check if clicking on an existing AP to drag it
        let clickedAP = null;
        for (const ap of this.state.accessPoints) {
            const dx = canvasX - ap.x;
            const dy = canvasY - ap.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance <= 15) {
                clickedAP = ap;
                break;
            }
        }

        if (clickedAP) {
            // Start dragging the AP
            this.state.isDraggingAP = true;
            this.state.draggedAP = clickedAP;
            this.state.selectedAP = clickedAP;
            this.showAPProperties(clickedAP);
            this.canvas.style.cursor = 'grabbing';
        } else {
            // Deselect
            this.state.selectedAP = null;
            this.hideAPProperties();
            this.render();
        }
    },

    handleMouseUp(event) {
        if (this.state.viewport.isPanning) {
            this.state.viewport.isPanning = false;
            this.canvas.style.cursor = 'default';
            return;
        }

        if (this.state.isDraggingAP) {
            this.state.isDraggingAP = false;
            this.state.draggedAP = null;
            this.canvas.style.cursor = 'default';
            this.refreshHeatmap();
        }

        if (this.state.isDraggingWalls) {
            this.stopDraggingWalls();
        }
    },

    async loadMaterials() {
        try {
            console.log('Loading materials from:', '/assets/js/wifi_obstructions.json');
            const response = await fetch('/assets/js/wifi_obstructions.json');
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            console.log('Materials data received:', data);

            if (!data || !data.materials) {
                throw new Error('Invalid materials data format');
            }

            this.state.materials = data;
            this.wallMaterials = data.materials;
            this.populateMaterialList();

            console.log('Materials database loaded successfully:', Object.keys(this.wallMaterials).length, 'materials');
            this.updateStatus('Materials loaded: ' + Object.keys(this.wallMaterials).length + ' types');
        } catch (error) {
            console.error('Failed to load materials:', error);
            const materialList = document.getElementById('materialList');
            if (materialList) {
                materialList.innerHTML = `<div style="color: #dc3545; font-size: 11px; padding: 10px;">
                    <strong>Error loading materials:</strong><br>${error.message}<br>
                    <small>Check browser console for details</small>
                </div>`;
            }
            this.updateStatus('Error: Failed to load materials database');
        }
    },

    populateMaterialList() {
        const materialList = document.getElementById('materialList');
        if (!materialList || !this.wallMaterials) return;

        materialList.innerHTML = '';

        for (const key in this.wallMaterials) {
            const material = this.wallMaterials[key];

            const item = document.createElement('div');
            item.className = 'rf-material-item';
            item.dataset.materialKey = key;

            // Add color indicator
            const colorBox = document.createElement('span');
            colorBox.style.display = 'inline-block';
            colorBox.style.width = '12px';
            colorBox.style.height = '12px';
            colorBox.style.backgroundColor = material.color;
            colorBox.style.marginRight = '8px';
            colorBox.style.border = '1px solid #ccc';
            colorBox.style.verticalAlign = 'middle';

            item.appendChild(colorBox);
            item.appendChild(document.createTextNode(material.name + ' (' + material.attenuation_db + ' dB)'));

            // Select drywall by default
            if (key === 'drywall') {
                item.classList.add('selected');
            }

            item.addEventListener('click', () => {
                document.querySelectorAll('.rf-material-item').forEach(i => i.classList.remove('selected'));
                item.classList.add('selected');
                this.state.selectedMaterial = key;
                this.state.wallDrawing.currentMaterial = key;
                this.updateStatus('Selected material: ' + material.name);
            });

            materialList.appendChild(item);
        }
    },

    // ========== RF SIMULATION ENGINE ==========

    /**
     * Calculate Free Space Path Loss (FSPL) in dB
     *
     * FSPL = 20*log10(4*π*d*f/c) where:
     * - d = distance in meters
     * - f = frequency in Hz
     * - c = speed of light (3×10^8 m/s)
     *
     * Simplified: FSPL(dB) = 20*log10(d) + 20*log10(f) - 147.55
     * where d is in meters and f is in Hz
     *
     * Reference: https://en.wikipedia.org/wiki/Free-space_path_loss
     */
    calculateFSPL(distancePixels, frequencyGHz) {
        if (!this.state.calibration.pixelsPerUnit) {
            // No calibration, use a default assumption (assume 100 pixels = 1 meter)
            const distanceMeters = distancePixels / 100;
            const frequencyHz = frequencyGHz * 1e9; // Convert GHz to Hz

            // Minimum distance to avoid infinity/negative values
            const d = Math.max(distanceMeters, 1.0);

            return 20 * Math.log10(d) + 20 * Math.log10(frequencyHz) - 147.55;
        }

        // Convert pixels to real-world distance
        let distanceUnits = distancePixels / this.state.calibration.pixelsPerUnit;

        // Convert to meters
        let distanceMeters;
        if (this.state.calibration.unit === 'feet') {
            distanceMeters = distanceUnits * 0.3048;
        } else {
            distanceMeters = distanceUnits;
        }

        // Minimum distance to avoid infinity (1 meter minimum for indoor)
        distanceMeters = Math.max(distanceMeters, 1.0);

        // Convert GHz to Hz for proper FSPL calculation
        const frequencyHz = frequencyGHz * 1e9;

        return 20 * Math.log10(distanceMeters) + 20 * Math.log10(frequencyHz) - 147.55;
    },

    /**
     * Check if a line segment (from AP to point) intersects with a wall
     * Returns the total attenuation in dB from all intersected walls
     */
    calculateWallAttenuation(x1, y1, x2, y2) {
        let totalAttenuation = 0;

        for (const wall of this.state.walls) {
            // FIX: Walls use wall.start and wall.end, not wall.x1/y1/x2/y2
            if (this.lineSegmentsIntersect(x1, y1, x2, y2, wall.start.x, wall.start.y, wall.end.x, wall.end.y)) {
                const material = this.wallMaterials[wall.material];
                if (material) {
                    totalAttenuation += material.attenuation_db;
                }
            }
        }

        return totalAttenuation;
    },

    /**
     * Check if two line segments intersect
     */
    lineSegmentsIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
        const denominator = ((x2 - x1) * (y4 - y3)) - ((y2 - y1) * (x4 - x3));

        if (denominator === 0) return false; // Parallel lines

        const ua = (((x4 - x3) * (y1 - y3)) - ((y4 - y3) * (x1 - x3))) / denominator;
        const ub = (((x2 - x1) * (y1 - y3)) - ((y2 - y1) * (x1 - x3))) / denominator;

        return (ua >= 0 && ua <= 1) && (ub >= 0 && ub <= 1);
    },

    /**
     * Calculate Indoor Path Loss using Log-Distance model
     *
     * Indoor Path Loss = FSPL(d0) + 10*n*log10(d/d0) + Wall Losses
     *
     * Where:
     * - d0 = reference distance (1 meter for indoor)
     * - n = path loss exponent (environment dependent)
     *   - 2.0 = free space
     *   - 2.5-3.0 = open office
     *   - 3.0-3.5 = office with partitions
     *   - 4.0-6.0 = dense walls/obstacles
     *
     * We'll use n=3.0 for typical office environment
     */
    calculateIndoorPathLoss(distancePixels, frequencyGHz) {
        // Convert pixel distance to meters
        let distanceMeters;

        if (!this.state.calibration.pixelsPerUnit) {
            // No calibration: assume 100 pixels = 1 meter
            distanceMeters = distancePixels / 100;
        } else {
            let distanceUnits = distancePixels / this.state.calibration.pixelsPerUnit;
            if (this.state.calibration.unit === 'feet') {
                distanceMeters = distanceUnits * 0.3048;
            } else {
                distanceMeters = distanceUnits;
            }
        }

        // Reference distance for indoor (1 meter)
        const d0 = 1.0;

        // Ensure minimum distance
        distanceMeters = Math.max(distanceMeters, d0);

        // Calculate FSPL at reference distance (1 meter)
        const frequencyHz = frequencyGHz * 1e9;
        const fspl_d0 = 20 * Math.log10(d0) + 20 * Math.log10(frequencyHz) - 147.55;

        // Path loss exponent (3.0 for typical office environment)
        const n = 3.0;

        // Log-distance path loss model
        const pathLoss = fspl_d0 + 10 * n * Math.log10(distanceMeters / d0);

        return pathLoss;
    },

    /**
     * Calculate signal strength at a specific point from all APs
     * Returns signal strength in dBm (or null if no APs)
     */
    calculateSignalAtPoint(x, y) {
        if (this.state.accessPoints.length === 0) return null;

        let maxSignal = -Infinity;

        for (const ap of this.state.accessPoints) {
            const dx = x - ap.x;
            const dy = y - ap.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Calculate indoor path loss using log-distance model
            const pathLoss = this.calculateIndoorPathLoss(distance, ap.frequency);

            // Calculate wall attenuation
            const wallLoss = this.calculateWallAttenuation(ap.x, ap.y, x, y);

            // Calculate received signal strength
            // RSS = TX Power + Antenna Gain - Path Loss - Wall Loss
            let rxSignal = ap.txPower + ap.gain - pathLoss - wallLoss;

            // For directional antennas, apply angle-based attenuation
            if (ap.pattern === 'directional') {
                const angleToPoint = Math.atan2(dy, dx) * 180 / Math.PI;
                let angleDiff = Math.abs(angleToPoint - ap.orientation) % 360;

                // Normalize angle difference to 0-180
                if (angleDiff > 180) angleDiff = 360 - angleDiff;

                // If point is outside beamwidth, apply additional attenuation
                const halfBeamwidth = ap.beamwidth / 2;
                if (angleDiff > halfBeamwidth) {
                    // Apply -20dB outside main lobe
                    rxSignal -= 20;
                }
            }

            maxSignal = Math.max(maxSignal, rxSignal);
        }

        return maxSignal;
    },

    /**
     * Generate heatmap data for the entire canvas
     */
    calculateHeatmap() {
        const resolution = this.state.simulation.gridResolution;
        const width = this.canvas.width;
        const height = this.canvas.height;

        const heatmapData = [];

        for (let y = 0; y < height; y += resolution) {
            for (let x = 0; x < width; x += resolution) {
                const signal = this.calculateSignalAtPoint(x, y);
                if (signal !== null) {
                    heatmapData.push({ x, y, signal });
                }
            }
        }

        this.state.simulation.heatmapData = heatmapData;
    },

    /**
     * Convert signal strength to color (red = weak, yellow = medium, green = strong)
     */
    signalToColor(signalDbm) {
        const minSignal = this.state.simulation.minSignal;
        const maxSignal = -30; // Excellent signal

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

        return 'rgba(' + r + ',' + g + ',' + b + ', 0.4)';
    },

    /**
     * Draw heatmap on canvas with bilinear interpolation for smooth gradients
     */
    drawHeatmap() {
        if (!this.state.simulation.heatmapData) return;

        const resolution = this.state.simulation.gridResolution;
        const width = this.canvas.width;
        const height = this.canvas.height;

        this.ctx.save();

        // Create a lookup grid for fast interpolation
        const grid = {};
        for (const point of this.state.simulation.heatmapData) {
            const key = point.x + '_' + point.y;
            grid[key] = point.signal;
        }

        // Helper function to get signal at grid point or null if not exists
        const getGridSignal = (x, y) => {
            const key = x + '_' + y;
            return grid[key] !== undefined ? grid[key] : null;
        };

        // Helper function to bilinearly interpolate signal strength
        const interpolateSignal = (x, y) => {
            // Find the 4 surrounding grid points
            const x0 = Math.floor(x / resolution) * resolution;
            const x1 = x0 + resolution;
            const y0 = Math.floor(y / resolution) * resolution;
            const y1 = y0 + resolution;

            // Get signals at the 4 corners
            const s00 = getGridSignal(x0, y0);
            const s10 = getGridSignal(x1, y0);
            const s01 = getGridSignal(x0, y1);
            const s11 = getGridSignal(x1, y1);

            // Count how many corners have valid signals
            const validCorners = [s00, s10, s01, s11].filter(s => s !== null);
            if (validCorners.length === 0) return null;

            // If we have less than 4 corners, use nearest neighbor
            if (validCorners.length < 4) {
                // Find nearest grid point
                const distances = [];
                if (s00 !== null) distances.push({ signal: s00, dist: Math.hypot(x - x0, y - y0) });
                if (s10 !== null) distances.push({ signal: s10, dist: Math.hypot(x - x1, y - y0) });
                if (s01 !== null) distances.push({ signal: s01, dist: Math.hypot(x - x0, y - y1) });
                if (s11 !== null) distances.push({ signal: s11, dist: Math.hypot(x - x1, y - y1) });
                distances.sort((a, b) => a.dist - b.dist);
                return distances[0].signal;
            }

            // Bilinear interpolation
            const tx = (x - x0) / resolution;
            const ty = (y - y0) / resolution;

            // Interpolate along x for both y values
            const s0 = s00 * (1 - tx) + s10 * tx;
            const s1 = s01 * (1 - tx) + s11 * tx;

            // Interpolate along y
            return s0 * (1 - ty) + s1 * ty;
        };

        // Render at sub-grid resolution for smooth appearance
        // Use 3-pixel blocks for good balance between quality and performance
        const renderResolution = 3;

        for (let y = 0; y < height; y += renderResolution) {
            for (let x = 0; x < width; x += renderResolution) {
                // Sample at the center of the render block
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

    /**
     * Regenerate heatmap if currently enabled
     * Call this after any changes to APs, walls, or floor plan
     */
    refreshHeatmap() {
        if (this.state.simulation.showHeatmap) {
            this.calculateHeatmap();
        }
        // Always render to update the canvas
        this.render();
    },

    // ========== END RF SIMULATION ENGINE ==========

    // ========== ZOOM AND PAN CONTROLS ==========

    /**
     * Zoom in by 25%
     */
    zoomIn() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        this.zoomAtPoint(centerX, centerY, 1.25);
    },

    /**
     * Zoom out by 25%
     */
    zoomOut() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        this.zoomAtPoint(centerX, centerY, 0.8);
    },

    /**
     * Reset zoom and pan to defaults
     */
    resetView() {
        this.state.viewport.scale = 1.0;
        this.state.viewport.offsetX = 0;
        this.state.viewport.offsetY = 0;
        this.updateZoomDisplay();
        this.render();
    },

    /**
     * Zoom at a specific point
     */
    zoomAtPoint(screenX, screenY, scaleFactor) {
        const oldScale = this.state.viewport.scale;
        const newScale = Math.max(
            this.state.viewport.minScale,
            Math.min(this.state.viewport.maxScale, oldScale * scaleFactor)
        );

        if (newScale === oldScale) return; // Already at limit

        // Calculate world position before zoom
        const worldX = (screenX - this.state.viewport.offsetX) / oldScale;
        const worldY = (screenY - this.state.viewport.offsetY) / oldScale;

        // Apply new scale
        this.state.viewport.scale = newScale;

        // Adjust offset to keep the same world point under the cursor
        this.state.viewport.offsetX = screenX - worldX * newScale;
        this.state.viewport.offsetY = screenY - worldY * newScale;

        this.updateZoomDisplay();
        this.render();
    },

    /**
     * Handle mouse wheel for zooming
     */
    handleWheel(event) {
        event.preventDefault();

        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const screenX = (x / rect.width) * this.canvas.width;
        const screenY = (y / rect.height) * this.canvas.height;

        // Zoom in or out based on wheel direction
        const scaleFactor = event.deltaY < 0 ? 1.1 : 0.9;
        this.zoomAtPoint(screenX, screenY, scaleFactor);
    },

    /**
     * Handle key up events
     */
    handleKeyUp(event) {
        // No specific key up handling needed yet
    },

    // ========== END ZOOM AND PAN CONTROLS ==========

    render() {
        const width = this.canvas.width;
        const height = this.canvas.height;

        // Clear entire canvas
        this.ctx.clearRect(0, 0, width, height);

        // Save context and apply zoom/pan transformation
        this.ctx.save();
        this.ctx.translate(this.state.viewport.offsetX, this.state.viewport.offsetY);
        this.ctx.scale(this.state.viewport.scale, this.state.viewport.scale);

        // Draw grid background
        this.ctx.strokeStyle = 'rgba(100, 100, 100, 0.2)';
        this.ctx.lineWidth = 1 / this.state.viewport.scale; // Adjust line width for zoom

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
            this.ctx.globalAlpha = 0.8;
            this.ctx.drawImage(img, offset.x, offset.y, drawWidth, drawHeight);
            this.ctx.restore();
        }

        // Draw heatmap (if enabled)
        if (this.state.simulation.showHeatmap) {
            this.drawHeatmap();
        }

        // Draw walls
        this.drawWalls();

        // Draw access points
        this.drawAccessPoints();

        // Draw calibration points and line
        if (this.state.calibration.point1) {
            const p1 = this.state.calibration.point1;

            this.ctx.save();
            this.ctx.fillStyle = '#007bff';
            this.ctx.beginPath();
            this.ctx.arc(p1.x, p1.y, 6, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(p1.x, p1.y, 6, 0, Math.PI * 2);
            this.ctx.stroke();
            this.ctx.restore();
        }

        if (this.state.calibration.point2) {
            const p2 = this.state.calibration.point2;

            this.ctx.save();
            this.ctx.fillStyle = '#007bff';
            this.ctx.beginPath();
            this.ctx.arc(p2.x, p2.y, 6, 0, Math.PI * 2);
            this.ctx.fill();

            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(p2.x, p2.y, 6, 0, Math.PI * 2);
            this.ctx.stroke();
            this.ctx.restore();

            // Draw calibration line
            const p1 = this.state.calibration.point1;
            this.ctx.save();
            this.ctx.strokeStyle = '#007bff';
            this.ctx.lineWidth = 2;
            this.ctx.setLineDash([5, 5]);
            this.ctx.beginPath();
            this.ctx.moveTo(p1.x, p1.y);
            this.ctx.lineTo(p2.x, p2.y);
            this.ctx.stroke();
            this.ctx.restore();
        }

        // Draw hover snap indicator (even when not actively drawing)
        if (this.state.wallDrawing.hoverSnapPoint && !this.state.wallDrawing.startPoint) {
            const snapPoint = this.state.wallDrawing.hoverSnapPoint;

            this.ctx.save();

            // Draw outer circle (white)
            this.ctx.beginPath();
            this.ctx.arc(snapPoint.x, snapPoint.y, 8, 0, Math.PI * 2);
            this.ctx.fillStyle = '#ffffff';
            this.ctx.fill();
            this.ctx.strokeStyle = '#007bff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            // Draw inner circle (blue)
            this.ctx.beginPath();
            this.ctx.arc(snapPoint.x, snapPoint.y, 3, 0, Math.PI * 2);
            this.ctx.fillStyle = '#007bff';
            this.ctx.fill();

            this.ctx.restore();
        }

        // Restore context (undo zoom/pan transformation)
        this.ctx.restore();
    },

    // ===== PHASE 3: Access Point Placement =====

    async loadHardwareDatabase() {
        try {
            console.log('Loading hardware from:', '/assets/js/wifi_hardware.json');
            const response = await fetch('/assets/js/wifi_hardware.json');
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            this.hardwareDatabase = await response.json();
            console.log('Hardware data received:', this.hardwareDatabase);

            if (!this.hardwareDatabase || !this.hardwareDatabase.vendors || !Array.isArray(this.hardwareDatabase.vendors)) {
                throw new Error('Invalid hardware data format');
            }

            this.populateVendorFilter();
            this.populateHardwareList();

            const totalDevices = this.hardwareDatabase.vendors.reduce((sum, vendor) => sum + vendor.models.length, 0);
            console.log('Hardware database loaded successfully:', totalDevices, 'devices');
            this.updateStatus('Hardware loaded: ' + totalDevices + ' devices');
        } catch (error) {
            console.error('Failed to load hardware database:', error);
            const hardwareList = document.getElementById('hardwareList');
            if (hardwareList) {
                hardwareList.innerHTML = `<div style="color: #dc3545; font-size: 11px; padding: 10px;">
                    <strong>Error loading hardware:</strong><br>${error.message}<br>
                    <small>Check browser console for details</small>
                </div>`;
            }
            this.updateStatus('Error: Failed to load hardware database');
        }
    },

    populateVendorFilter() {
        const vendorFilter = document.getElementById('vendorFilter');
        if (!vendorFilter || !this.hardwareDatabase) return;

        // Keep "All Vendors" option
        vendorFilter.innerHTML = '<option value="all">All Vendors</option>';

        // Add vendors
        this.hardwareDatabase.vendors.forEach((vendor, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = vendor.name;
            vendorFilter.appendChild(option);
        });

        vendorFilter.addEventListener('change', () => {
            this.populateHardwareList(vendorFilter.value);
        });
    },

    populateHardwareList(filterVendor = 'all') {
        const hardwareList = document.getElementById('hardwareList');
        if (!hardwareList || !this.hardwareDatabase) return;

        hardwareList.innerHTML = '';

        this.hardwareDatabase.vendors.forEach((vendor, vendorIndex) => {
            if (filterVendor !== 'all' && vendorIndex.toString() !== filterVendor) return;

            vendor.models.forEach((hardware, modelIndex) => {
                const item = document.createElement('div');
                item.className = 'rf-hardware-item';
                item.draggable = true;

                // Icon based on pattern
                const icon = document.createElement('span');
                icon.className = 'rf-hardware-icon';
                icon.textContent = hardware.pattern === 'omni' ? '⭕' : '▶️';

                // Name
                const name = document.createElement('span');
                name.className = 'rf-hardware-name';
                name.textContent = hardware.name;

                // Specs
                const specs = document.createElement('div');
                specs.className = 'rf-hardware-specs';
                const freqStr = Array.isArray(hardware.frequency) ? hardware.frequency.join('/') : hardware.frequency;
                specs.textContent = freqStr + ' GHz | ' + hardware.tx_power + ' dBm | ' + hardware.gain_dbi + ' dBi';

                item.appendChild(icon);
                item.appendChild(name);
                item.appendChild(specs);

                // Drag event handlers
                item.addEventListener('dragstart', (e) => {
                    item.classList.add('dragging');
                    const hardwareData = {
                        vendor: vendor.name,
                        model: hardware.name,
                        ...hardware
                    };
                    e.dataTransfer.setData('application/json', JSON.stringify(hardwareData));
                    e.dataTransfer.effectAllowed = 'copy';
                });

                item.addEventListener('dragend', (e) => {
                    item.classList.remove('dragging');
                });

                hardwareList.appendChild(item);
            });
        });
    },

    handleCanvasDrop(event) {
        event.preventDefault();

        try {
            const hardwareData = JSON.parse(event.dataTransfer.getData('application/json'));
            if (!hardwareData) return;

            const rect = this.canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const canvasX = (x / rect.width) * this.canvas.width;
            const canvasY = (y / rect.height) * this.canvas.height;

            this.placeAccessPoint(canvasX, canvasY, hardwareData);
        } catch (error) {
            console.error('Error handling drop:', error);
        }
    },

    placeAccessPoint(x, y, hardware) {
        const ap = {
            id: 'ap-' + Date.now(),
            x: x,
            y: y,
            pattern: hardware.pattern,
            txPower: hardware.tx_power || 20,
            gain: hardware.gain_dbi || 4,
            frequency: Array.isArray(hardware.frequency) ? hardware.frequency[0] : hardware.frequency,
            beamwidth: hardware.beamwidth || 360,
            orientation: 0,
            vendor: hardware.vendor,
            model: hardware.model,
            name: 'AP-' + (this.state.accessPoints.length + 1)
        };

        this.state.accessPoints.push(ap);
        this.refreshHeatmap();
        this.updateStatus('Access Point placed: ' + ap.name);
    },

    drawAccessPoints() {
        if (!this.state.accessPoints || this.state.accessPoints.length === 0) return;

        this.ctx.save();

        for (const ap of this.state.accessPoints) {
            const isSelected = this.state.selectedAP && this.state.selectedAP.id === ap.id;

            if (ap.pattern === 'omni') {
                // Draw omni AP as circle
                this.ctx.beginPath();
                this.ctx.arc(ap.x, ap.y, 15, 0, Math.PI * 2);
                this.ctx.fillStyle = '#28a745';
                this.ctx.fill();

                // Border
                this.ctx.strokeStyle = isSelected ? '#007bff' : '#1e7e34';
                this.ctx.lineWidth = isSelected ? 3 : 2;
                this.ctx.stroke();
            } else {
                // Draw directional AP as triangle
                this.ctx.save();
                this.ctx.translate(ap.x, ap.y);
                this.ctx.rotate((ap.orientation * Math.PI) / 180);

                this.ctx.beginPath();
                this.ctx.moveTo(20, 0);
                this.ctx.lineTo(-10, -15);
                this.ctx.lineTo(-10, 15);
                this.ctx.closePath();

                this.ctx.fillStyle = '#28a745';
                this.ctx.fill();

                this.ctx.strokeStyle = isSelected ? '#007bff' : '#1e7e34';
                this.ctx.lineWidth = isSelected ? 3 : 2;
                this.ctx.stroke();

                this.ctx.restore();
            }

            // Draw label
            this.ctx.fillStyle = '#ffffff';
            this.ctx.strokeStyle = '#000000';
            this.ctx.lineWidth = 3;
            this.ctx.font = 'bold 11px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.strokeText(ap.name, ap.x, ap.y + 30);
            this.ctx.fillText(ap.name, ap.x, ap.y + 30);
        }

        this.ctx.restore();
    },

    handleAPSelection(canvasX, canvasY) {
        // Check if click is on an AP
        let clickedAP = null;

        for (const ap of this.state.accessPoints) {
            const dx = canvasX - ap.x;
            const dy = canvasY - ap.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance <= 15) {
                clickedAP = ap;
                break;
            }
        }

        if (clickedAP) {
            this.state.selectedAP = clickedAP;
            this.showAPProperties(clickedAP);
            this.render();
        } else {
            this.state.selectedAP = null;
            this.hideAPProperties();
            this.render();
        }
    },

    showAPProperties(ap) {
        const propertiesSection = document.getElementById('apPropertiesSection');
        if (!propertiesSection) return;

        propertiesSection.style.display = 'block';

        // Populate fields
        const apName = document.getElementById('apName');
        const txPower = document.getElementById('txPower');
        const txPowerValue = document.getElementById('txPowerValue');
        const gain = document.getElementById('gain');
        const gainValue = document.getElementById('gainValue');
        const frequency = document.getElementById('frequency');
        const orientation = document.getElementById('orientation');
        const orientationValue = document.getElementById('orientationValue');
        const orientationGroup = document.getElementById('orientationGroup');
        const beamwidth = document.getElementById('beamwidth');
        const beamwidthValue = document.getElementById('beamwidthValue');
        const beamwidthGroup = document.getElementById('beamwidthGroup');

        if (apName) apName.value = ap.name;
        if (txPower) txPower.value = ap.txPower;
        if (txPowerValue) txPowerValue.textContent = ap.txPower;
        if (gain) gain.value = ap.gain;
        if (gainValue) gainValue.textContent = ap.gain;
        if (frequency) frequency.value = ap.frequency * 1000; // the menu is in MHz

        // Show/hide orientation and beamwidth for directional APs
        if (ap.pattern === 'directional') {
            if (orientationGroup) orientationGroup.style.display = 'block';
            if (beamwidthGroup) beamwidthGroup.style.display = 'block';
            if (orientation) orientation.value = ap.orientation;
            if (orientationValue) orientationValue.textContent = ap.orientation;
            if (beamwidth) beamwidth.value = ap.beamwidth;
            if (beamwidthValue) beamwidthValue.textContent = ap.beamwidth;
        } else {
            if (orientationGroup) orientationGroup.style.display = 'none';
            if (beamwidthGroup) beamwidthGroup.style.display = 'none';
        }

        // Setup event listeners for sliders
        if (txPower) {
            txPower.oninput = function() {
                if (txPowerValue) txPowerValue.textContent = this.value;
            };
        }

        if (gain) {
            gain.oninput = function() {
                if (gainValue) gainValue.textContent = this.value;
            };
        }

        if (orientation) {
            orientation.oninput = function() {
                if (orientationValue) orientationValue.textContent = this.value;
            };
        }

        if (beamwidth) {
            beamwidth.oninput = function() {
                if (beamwidthValue) beamwidthValue.textContent = this.value;
            };
        }

        // Setup Apply button
        const applyBtn = document.getElementById('applyAPBtn');
        if (applyBtn) {
            applyBtn.onclick = () => this.applyAPProperties();
        }

        // Setup Delete button
        const deleteBtn = document.getElementById('deleteAPBtn');
        if (deleteBtn) {
            deleteBtn.onclick = () => this.deleteAP();
        }
    },

    hideAPProperties() {
        const propertiesSection = document.getElementById('apPropertiesSection');
        if (propertiesSection) {
            propertiesSection.style.display = 'none';
        }
    },

    applyAPProperties() {
        if (!this.state.selectedAP) return;

        const apName = document.getElementById('apName');
        const txPower = document.getElementById('txPower');
        const gain = document.getElementById('gain');
        const frequency = document.getElementById('frequency');
        const orientation = document.getElementById('orientation');
        const beamwidth = document.getElementById('beamwidth');

        this.state.selectedAP.name = apName ? apName.value : this.state.selectedAP.name;
        this.state.selectedAP.txPower = txPower ? parseFloat(txPower.value) : this.state.selectedAP.txPower;
        this.state.selectedAP.gain = gain ? parseFloat(gain.value) : this.state.selectedAP.gain;
        this.state.selectedAP.frequency = frequency && frequency.value ? Number(frequency.value) / 1000 : this.state.selectedAP.frequency;

        if (this.state.selectedAP.pattern === 'directional') {
            this.state.selectedAP.orientation = orientation ? parseInt(orientation.value) : this.state.selectedAP.orientation;
            this.state.selectedAP.beamwidth = beamwidth ? parseInt(beamwidth.value) : this.state.selectedAP.beamwidth;
        }

        this.refreshHeatmap();
        this.updateStatus('AP properties updated: ' + this.state.selectedAP.name);
    },

    deleteAP() {
        if (!this.state.selectedAP) return;

        const apName = this.state.selectedAP.name;
        this.state.accessPoints = this.state.accessPoints.filter(ap => ap.id !== this.state.selectedAP.id);
        this.state.selectedAP = null;
        this.hideAPProperties();
        this.refreshHeatmap();
        this.updateStatus('Access Point deleted: ' + apName);
    },

    // ===== PHASE 4: Wall Drawing & Materials =====

    toggleWallDrawing() {
        this.state.wallDrawing.isActive = !this.state.wallDrawing.isActive;
        this.canvas.style.cursor = this.state.wallDrawing.isActive ? 'crosshair' : 'default';

        const indicator = document.getElementById('wallModeIndicator');
        if (indicator) {
            if (this.state.wallDrawing.isActive) {
                indicator.textContent = 'Wall Mode: ON (Press W)';
                indicator.className = 'rf-mode-indicator active';
            } else {
                indicator.textContent = 'Wall Mode: OFF (Press W)';
                indicator.className = 'rf-mode-indicator inactive';
            }
        }

        this.updateStatus(
            this.state.wallDrawing.isActive ? 'Wall Drawing Mode: ON - Click to draw walls' : 'Wall Drawing Mode: OFF'
        );
    },

    /**
     * Find the nearest wall endpoint to a given point
     * Returns {x, y, distance} or null if no endpoints within snap distance
     */
    findNearestWallEndpoint(x, y) {
        if (!this.state.wallDrawing.snapToEndpoints || this.state.walls.length === 0) {
            return null;
        }

        let nearestPoint = null;
        // Scale snap distance based on zoom level (keep it consistent in screen space)
        let minDistance = this.state.wallDrawing.snapDistance / this.state.viewport.scale;

        for (const wall of this.state.walls) {
            // Check start point
            const distToStart = Math.sqrt(
                Math.pow(x - wall.start.x, 2) + Math.pow(y - wall.start.y, 2)
            );
            if (distToStart < minDistance) {
                minDistance = distToStart;
                nearestPoint = { x: wall.start.x, y: wall.start.y, distance: distToStart };
            }

            // Check end point
            const distToEnd = Math.sqrt(
                Math.pow(x - wall.end.x, 2) + Math.pow(y - wall.end.y, 2)
            );
            if (distToEnd < minDistance) {
                minDistance = distToEnd;
                nearestPoint = { x: wall.end.x, y: wall.end.y, distance: distToEnd };
            }
        }

        return nearestPoint;
    },

    handleWallDrawingClick(canvasX, canvasY, event) {
        // If in selection mode, select/deselect walls instead of drawing
        if (this.state.wallSelectionMode) {
            const clickedWall = this.findWallAtPoint(canvasX, canvasY);

            if (clickedWall) {
                // Check if we should start dragging or just select
                const isAlreadySelected = this.state.selectedWalls.includes(clickedWall.id);
                const multiSelect = event && event.ctrlKey;

                if (isAlreadySelected && !multiSelect) {
                    // Start dragging the selected walls
                    this.startDraggingWalls(canvasX, canvasY);
                } else {
                    // Toggle selection
                    this.toggleWallSelection(clickedWall, multiSelect);
                }
            } else if (!event || !event.ctrlKey) {
                // Clear selection if clicking empty space (without Ctrl)
                this.clearWallSelection();
            }
            return;
        }

        // Normal wall drawing mode
        // Apply snapping if enabled
        const snapPoint = this.findNearestWallEndpoint(canvasX, canvasY);
        const clickPoint = snapPoint ? { x: snapPoint.x, y: snapPoint.y } : { x: canvasX, y: canvasY };

        if (!this.state.wallDrawing.startPoint) {
            // First click - set start point
            this.state.wallDrawing.startPoint = clickPoint;
            this.updateStatus('Wall Drawing: Click second point to complete wall');
        } else {
            // Second click - complete wall
            this.addWall(this.state.wallDrawing.startPoint, clickPoint);

            // Continuous drawing mode: start next wall from this endpoint
            if (this.state.wallDrawing.continuousMode) {
                this.state.wallDrawing.startPoint = clickPoint;
                this.state.wallDrawing.previewEnd = null;
                this.updateStatus('Wall created - Click to continue (Continuous Mode)');
            } else {
                this.state.wallDrawing.startPoint = null;
                this.state.wallDrawing.previewEnd = null;
                this.updateStatus('Wall created - Click to start another wall');
            }
        }
    },

    addWall(start, end) {
        const wall = {
            id: 'wall-' + Date.now(),
            start: start,
            end: end,
            material: this.state.wallDrawing.currentMaterial
        };

        this.state.walls.push(wall);
        this.refreshHeatmap();
    },

    // ========== WALL SELECTION FUNCTIONS ==========

    /**
     * Toggle wall selection
     */
    toggleWallSelection(wall, multiSelect) {
        if (!wall) return;

        const index = this.state.selectedWalls.indexOf(wall.id);

        if (multiSelect) {
            // Ctrl+Click: Add/remove from selection
            if (index > -1) {
                this.state.selectedWalls.splice(index, 1);
            } else {
                this.state.selectedWalls.push(wall.id);
            }
        } else {
            // Normal click: Select only this wall
            if (index > -1 && this.state.selectedWalls.length === 1) {
                // Deselect if it's the only selected wall
                this.state.selectedWalls = [];
            } else {
                this.state.selectedWalls = [wall.id];
            }
        }

        this.updateWallSelectionUI();
        this.render();
    },

    /**
     * Clear all wall selections
     */
    clearWallSelection() {
        this.state.selectedWalls = [];
        this.updateWallSelectionUI();
        this.render();
    },

    /**
     * Copy selected walls to clipboard
     */
    copySelectedWalls() {
        if (this.state.selectedWalls.length === 0) return;

        // Find all selected walls
        const selectedWalls = this.state.walls.filter(wall =>
            this.state.selectedWalls.includes(wall.id)
        );

        // Calculate bounding box center for relative positioning
        let minX = Infinity, minY = Infinity;
        for (const wall of selectedWalls) {
            minX = Math.min(minX, wall.start.x, wall.end.x);
            minY = Math.min(minY, wall.start.y, wall.end.y);
        }

        // Store walls with relative positions
        this.state.wallClipboard = selectedWalls.map(wall => ({
            start: { x: wall.start.x - minX, y: wall.start.y - minY },
            end: { x: wall.end.x - minX, y: wall.end.y - minY },
            material: wall.material
        }));

        this.updateWallSelectionUI();
        this.updateStatus('Copied ' + this.state.selectedWalls.length + ' wall(s)');
    },

    /**
     * Paste walls from clipboard at cursor position
     */
    pasteWalls() {
        if (!this.state.wallClipboard || this.state.wallClipboard.length === 0) return;

        // Use last mouse position or center of canvas
        const pasteX = this.lastMouseX || this.canvas.width / 2;
        const pasteY = this.lastMouseY || this.canvas.height / 2;

        // Clear current selection
        this.state.selectedWalls = [];

        // Paste walls at new location
        for (const wallTemplate of this.state.wallClipboard) {
            const wall = {
                id: 'wall-' + Date.now() + '-' + Math.random(),
                start: { x: pasteX + wallTemplate.start.x, y: pasteY + wallTemplate.start.y },
                end: { x: pasteX + wallTemplate.end.x, y: pasteY + wallTemplate.end.y },
                material: wallTemplate.material
            };
            this.state.walls.push(wall);
            this.state.selectedWalls.push(wall.id);
        }

        this.updateWallSelectionUI();
        this.refreshHeatmap();
        this.updateStatus('Pasted ' + this.state.wallClipboard.length + ' wall(s)');
    },

    /**
     * Delete selected walls
     */
    deleteSelectedWalls() {
        if (this.state.selectedWalls.length === 0) return;

        const count = this.state.selectedWalls.length;
        this.state.walls = this.state.walls.filter(wall =>
            !this.state.selectedWalls.includes(wall.id)
        );

        this.state.selectedWalls = [];
        this.updateWallSelectionUI();
        this.refreshHeatmap();
        this.updateStatus('Deleted ' + count + ' wall(s)');
    },

    /**
     * Start dragging selected walls
     */
    startDraggingWalls(x, y) {
        this.state.isDraggingWalls = true;
        this.state.wallDragStart = { x: x, y: y };
        this.canvas.style.cursor = 'move';
    },

    /**
     * Update wall positions while dragging
     */
    updateDraggingWalls(x, y) {
        if (!this.state.isDraggingWalls || !this.state.wallDragStart) return;

        const dx = x - this.state.wallDragStart.x;
        const dy = y - this.state.wallDragStart.y;

        // Move all selected walls
        for (const wall of this.state.walls) {
            if (this.state.selectedWalls.includes(wall.id)) {
                wall.start.x += dx;
                wall.start.y += dy;
                wall.end.x += dx;
                wall.end.y += dy;
            }
        }

        this.state.wallDragStart = { x: x, y: y };
        this.render();
    },

    /**
     * Stop dragging walls
     */
    stopDraggingWalls() {
        if (this.state.isDraggingWalls) {
            this.state.isDraggingWalls = false;
            this.state.wallDragStart = null;
            this.canvas.style.cursor = 'default';
            this.refreshHeatmap();
        }
    },

    /**
     * Update UI buttons based on selection state
     */
    updateWallSelectionUI() {
        const selectedCount = this.state.selectedWalls.length;
        const hasClipboard = this.state.wallClipboard && this.state.wallClipboard.length > 0;

        const copyBtn = document.getElementById('copyWallsBtn');
        const pasteBtn = document.getElementById('pasteWallsBtn');
        const deleteBtn = document.getElementById('deleteWallsBtn');
        const countSpan = document.getElementById('selectedWallCount');

        if (copyBtn) copyBtn.disabled = selectedCount === 0;
        if (deleteBtn) deleteBtn.disabled = selectedCount === 0;
        if (pasteBtn) pasteBtn.disabled = !hasClipboard;
        if (countSpan) countSpan.textContent = selectedCount;
    },

    /**
     * Handle wall selection keyboard shortcuts (when wall mode is active)
     */
    handleWallSelectionShortcuts(e) {
        // Only handle wall selection shortcuts when wall mode is active
        if (!this.state.wallDrawing.isActive) {
            return;
        }

        // Ctrl+C: Copy
        if (e.ctrlKey && e.key === 'c' && this.state.selectedWalls.length > 0) {
            e.preventDefault();
            this.copySelectedWalls();
            return;
        }

        // Ctrl+V: Paste
        if (e.ctrlKey && e.key === 'v' && this.state.wallClipboard) {
            e.preventDefault();
            this.pasteWalls();
            return;
        }

        // Delete or Backspace: Delete selected
        if ((e.key === 'Delete' || e.key === 'Backspace') && this.state.selectedWalls.length > 0) {
            e.preventDefault();
            this.deleteSelectedWalls();
            return;
        }

        // Escape: Clear selection
        if (e.key === 'Escape') {
            this.clearWallSelection();
            return;
        }
    },

    // ========== END WALL SELECTION FUNCTIONS ==========

    drawWalls() {
        if (!this.state.walls || this.state.walls.length === 0) {
            // Still draw preview if in wall drawing mode
            if (this.state.wallDrawing.startPoint && this.state.wallDrawing.previewEnd) {
                this.drawWallPreview();
            }
            return;
        }

        this.ctx.save();

        for (const wall of this.state.walls) {
            const material = this.wallMaterials ? this.wallMaterials[wall.material] : null;
            if (!material) continue;

            const isSelected = this.state.selectedWalls.includes(wall.id);

            this.ctx.beginPath();
            this.ctx.moveTo(wall.start.x, wall.start.y);
            this.ctx.lineTo(wall.end.x, wall.end.y);
            this.ctx.strokeStyle = isSelected ? '#00ff00' : material.color;
            this.ctx.lineWidth = isSelected ? 6 : 4;
            this.ctx.stroke();

            // Draw selection handles for selected walls
            if (isSelected) {
                this.ctx.fillStyle = '#00ff00';
                this.ctx.beginPath();
                this.ctx.arc(wall.start.x, wall.start.y, 5, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.beginPath();
                this.ctx.arc(wall.end.x, wall.end.y, 5, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }

        // Draw preview
        if (this.state.wallDrawing.startPoint && this.state.wallDrawing.previewEnd) {
            this.drawWallPreview();
        }

        this.ctx.restore();
    },

    drawWallPreview() {
        if (!this.state.wallDrawing.startPoint || !this.state.wallDrawing.previewEnd) return;

        this.ctx.save();

        // Draw preview line
        this.ctx.beginPath();
        this.ctx.moveTo(this.state.wallDrawing.startPoint.x, this.state.wallDrawing.startPoint.y);
        this.ctx.lineTo(this.state.wallDrawing.previewEnd.x, this.state.wallDrawing.previewEnd.y);
        this.ctx.strokeStyle = '#ffc107';
        this.ctx.lineWidth = 4;
        this.ctx.setLineDash([5, 5]);
        this.ctx.stroke();
        this.ctx.setLineDash([]);

        // Draw snap indicator if snapping is active
        if (this.state.wallDrawing.snapPreview) {
            const snapPoint = this.state.wallDrawing.snapPreview;

            // Draw outer circle (white)
            this.ctx.beginPath();
            this.ctx.arc(snapPoint.x, snapPoint.y, 8, 0, Math.PI * 2);
            this.ctx.fillStyle = '#ffffff';
            this.ctx.fill();
            this.ctx.strokeStyle = '#007bff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            // Draw inner circle (blue)
            this.ctx.beginPath();
            this.ctx.arc(snapPoint.x, snapPoint.y, 3, 0, Math.PI * 2);
            this.ctx.fillStyle = '#007bff';
            this.ctx.fill();
        }

        this.ctx.restore();
    },

    handleRightClick(event) {
        event.preventDefault();

        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const canvasX = (x / rect.width) * this.canvas.width;
        const canvasY = (y / rect.height) * this.canvas.height;

        // Check if right-click is on a wall
        const clickedWall = this.findWallAtPoint(canvasX, canvasY);

        if (clickedWall) {
            this.showWallContextMenu(event.clientX, event.clientY, clickedWall);
        }
    },

    findWallAtPoint(x, y, tolerance = 10) {
        for (const wall of this.state.walls) {
            const distance = this.pointToLineDistance(x, y, wall.start.x, wall.start.y, wall.end.x, wall.end.y);
            if (distance <= tolerance) {
                return wall;
            }
        }
        return null;
    },

    pointToLineDistance(px, py, x1, y1, x2, y2) {
        const A = px - x1;
        const B = py - y1;
        const C = x2 - x1;
        const D = y2 - y1;

        const dot = A * C + B * D;
        const lenSq = C * C + D * D;
        let param = -1;

        if (lenSq !== 0) {
            param = dot / lenSq;
        }

        let xx, yy;

        if (param < 0) {
            xx = x1;
            yy = y1;
        } else if (param > 1) {
            xx = x2;
            yy = y2;
        } else {
            xx = x1 + param * C;
            yy = y1 + param * D;
        }

        const dx = px - xx;
        const dy = py - yy;
        return Math.sqrt(dx * dx + dy * dy);
    },

    showWallContextMenu(clientX, clientY, wall) {
        // Simple implementation using confirm - in production, use a proper context menu
        const action = confirm('Delete this wall? OK = Delete, Cancel = Keep');
        if (action) {
            this.deleteWall(wall);
        }
    },

    deleteWall(wall) {
        this.state.walls = this.state.walls.filter(w => w.id !== wall.id);
        this.state.selectedWall = null;
        this.refreshHeatmap();
        this.updateStatus('Wall deleted');
    },

    handleKeyDown(event) {
        // First, handle wall selection shortcuts (Ctrl+C, Ctrl+V, Delete, Escape)
        this.handleWallSelectionShortcuts(event);

        // Then handle main keyboard shortcuts
        switch (event.key.toLowerCase()) {
            case 'w':
                if (!this.state.calibration.isCalibrating) {
                    this.toggleWallDrawing();
                }
                break;
            case 'escape':
                if (this.state.wallDrawing.isActive) {
                    this.state.wallDrawing.startPoint = null;
                    this.state.wallDrawing.previewEnd = null;
                    this.render();
                    this.updateStatus('Wall drawing cancelled');
                }
                break;
            case 'delete':
                if (this.state.selectedAP) {
                    this.deleteAP();
                } else if (this.state.selectedWall) {
                    this.deleteWall(this.state.selectedWall);
                }
                break;
        }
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
    document.addEventListener('DOMContentLoaded', () => RFTool.init());
} else {
    RFTool.init();
}
