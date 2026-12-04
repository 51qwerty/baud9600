/**
 * State Management System for RF Predictive Modeling Tool
 *
 * This module manages the application state including:
 * - Floor plan management
 * - Access point tracking
 * - Wall/obstacle management
 * - Calibration state
 * - Application mode (Preview, Edit, Simulate)
 *
 * @module RFStateManager
 * @version 1.0.0
 * @author JavaScript Lead - RF Predictive Modeling Tool
 */

'use strict';

/**
 * Application modes
 */
const APP_MODES = Object.freeze({
  PREVIEW: 'preview',
  EDIT: 'edit',
  SIMULATE: 'simulate'
});

/**
 * State manager class implementing singleton pattern
 */
class RFStateManager {
  constructor() {
    if (RFStateManager.instance) {
      return RFStateManager.instance;
    }

    this.state = {
      // Application mode
      mode: APP_MODES.PREVIEW,

      // Floor plan data
      floorPlan: {
        image: null,
        imageData: null,
        filename: null,
        width: 0,
        height: 0,
        loaded: false
      },

      // Calibration data
      calibration: {
        isCalibrated: false,
        pixelsPerUnit: null,
        scaleUnit: 'meters',
        calibrationPoints: [],
        realWorldDistance: null
      },

      // Access points
      accessPoints: [],
      selectedAP: null,

      // Walls and obstacles
      walls: [],
      selectedWall: null,

      // Simulation settings
      simulation: {
        noiseFloor: -90,
        rfOpacity: 0.6,
        gridResolution: 10,
        isSimulating: false,
        heatmapData: null
      },

      // Hardware database
      hardwareDatabase: null,

      // Project metadata
      project: {
        name: 'Untitled Project',
        createdDate: null,
        lastModified: null
      }
    };

    // Listeners for state changes
    this.listeners = {
      mode: [],
      floorPlan: [],
      calibration: [],
      accessPoints: [],
      walls: [],
      simulation: [],
      project: []
    };

    // Counter for generating unique IDs
    this.idCounters = {
      ap: 0,
      wall: 0
    };

    RFStateManager.instance = this;
  }

  /**
   * Get current application state (deep copy to prevent mutations)
   *
   * @returns {Object} Current state
   */
  getState() {
    return JSON.parse(JSON.stringify(this.state));
  }

  /**
   * Subscribe to state changes
   *
   * @param {string} key - State key to watch
   * @param {Function} callback - Callback function to execute on change
   * @returns {Function} Unsubscribe function
   */
  subscribe(key, callback) {
    if (!this.listeners[key]) {
      throw new Error(`Invalid state key: ${key}`);
    }

    this.listeners[key].push(callback);

    // Return unsubscribe function
    return () => {
      const index = this.listeners[key].indexOf(callback);
      if (index > -1) {
        this.listeners[key].splice(index, 1);
      }
    };
  }

  /**
   * Notify all listeners of a state change
   *
   * @param {string} key - State key that changed
   * @private
   */
  notifyListeners(key) {
    if (this.listeners[key]) {
      const relevantState = this.state[key];
      this.listeners[key].forEach(callback => {
        try {
          callback(relevantState);
        } catch (error) {
          console.error(`Error in state listener for ${key}:`, error);
        }
      });
    }
  }

  /**
   * Set application mode
   *
   * @param {string} mode - One of APP_MODES values
   */
  setMode(mode) {
    if (!Object.values(APP_MODES).includes(mode)) {
      throw new Error(`Invalid mode: ${mode}`);
    }

    this.state.mode = mode;
    this.notifyListeners('mode');
  }

  /**
   * Get current mode
   *
   * @returns {string} Current mode
   */
  getMode() {
    return this.state.mode;
  }

  /**
   * Load floor plan
   *
   * @param {Object} floorPlanData - Floor plan data {image, imageData, filename, width, height}
   */
  loadFloorPlan(floorPlanData) {
    this.state.floorPlan = {
      ...this.state.floorPlan,
      ...floorPlanData,
      loaded: true
    };

    this.notifyListeners('floorPlan');
  }

  /**
   * Clear floor plan
   */
  clearFloorPlan() {
    this.state.floorPlan = {
      image: null,
      imageData: null,
      filename: null,
      width: 0,
      height: 0,
      loaded: false
    };

    this.notifyListeners('floorPlan');
  }

  /**
   * Get floor plan data
   *
   * @returns {Object} Floor plan data
   */
  getFloorPlan() {
    return { ...this.state.floorPlan };
  }

  /**
   * Set calibration data
   *
   * @param {Object} calibrationData - Calibration data
   */
  setCalibration(calibrationData) {
    this.state.calibration = {
      ...this.state.calibration,
      ...calibrationData,
      isCalibrated: true
    };

    this.notifyListeners('calibration');
  }

  /**
   * Clear calibration
   */
  clearCalibration() {
    this.state.calibration = {
      isCalibrated: false,
      pixelsPerUnit: null,
      scaleUnit: 'meters',
      calibrationPoints: [],
      realWorldDistance: null
    };

    this.notifyListeners('calibration');
  }

  /**
   * Get calibration data
   *
   * @returns {Object} Calibration data
   */
  getCalibration() {
    return { ...this.state.calibration };
  }

  /**
   * Check if calibration is valid
   *
   * @returns {boolean} True if calibrated
   */
  isCalibrated() {
    return this.state.calibration.isCalibrated &&
           this.state.calibration.pixelsPerUnit > 0;
  }

  /**
   * Add access point
   *
   * @param {Object} apData - Access point configuration
   * @returns {Object} Added access point with generated ID
   */
  addAccessPoint(apData) {
    const id = `ap-${++this.idCounters.ap}`;
    const ap = {
      id,
      ...apData,
      createdAt: new Date().toISOString()
    };

    this.state.accessPoints.push(ap);
    this.notifyListeners('accessPoints');

    return ap;
  }

  /**
   * Update access point
   *
   * @param {string} id - Access point ID
   * @param {Object} updates - Properties to update
   * @returns {Object|null} Updated access point or null if not found
   */
  updateAccessPoint(id, updates) {
    const index = this.state.accessPoints.findIndex(ap => ap.id === id);

    if (index === -1) {
      return null;
    }

    this.state.accessPoints[index] = {
      ...this.state.accessPoints[index],
      ...updates
    };

    this.notifyListeners('accessPoints');

    return this.state.accessPoints[index];
  }

  /**
   * Remove access point
   *
   * @param {string} id - Access point ID
   * @returns {boolean} True if removed, false if not found
   */
  removeAccessPoint(id) {
    const initialLength = this.state.accessPoints.length;
    this.state.accessPoints = this.state.accessPoints.filter(ap => ap.id !== id);

    if (this.state.accessPoints.length < initialLength) {
      if (this.state.selectedAP === id) {
        this.state.selectedAP = null;
      }

      this.notifyListeners('accessPoints');
      return true;
    }

    return false;
  }

  /**
   * Get all access points
   *
   * @returns {Array} Array of access points
   */
  getAccessPoints() {
    return [...this.state.accessPoints];
  }

  /**
   * Get access point by ID
   *
   * @param {string} id - Access point ID
   * @returns {Object|null} Access point or null if not found
   */
  getAccessPointById(id) {
    const ap = this.state.accessPoints.find(ap => ap.id === id);
    return ap ? { ...ap } : null;
  }

  /**
   * Select access point
   *
   * @param {string|null} id - Access point ID or null to deselect
   */
  selectAccessPoint(id) {
    this.state.selectedAP = id;
    this.notifyListeners('accessPoints');
  }

  /**
   * Get selected access point
   *
   * @returns {Object|null} Selected access point or null
   */
  getSelectedAccessPoint() {
    if (!this.state.selectedAP) {
      return null;
    }

    return this.getAccessPointById(this.state.selectedAP);
  }

  /**
   * Add wall
   *
   * @param {Object} wallData - Wall configuration {start, end, material, thickness}
   * @returns {Object} Added wall with generated ID
   */
  addWall(wallData) {
    const id = `wall-${++this.idCounters.wall}`;
    const wall = {
      id,
      ...wallData,
      createdAt: new Date().toISOString()
    };

    this.state.walls.push(wall);
    this.notifyListeners('walls');

    return wall;
  }

  /**
   * Update wall
   *
   * @param {string} id - Wall ID
   * @param {Object} updates - Properties to update
   * @returns {Object|null} Updated wall or null if not found
   */
  updateWall(id, updates) {
    const index = this.state.walls.findIndex(wall => wall.id === id);

    if (index === -1) {
      return null;
    }

    this.state.walls[index] = {
      ...this.state.walls[index],
      ...updates
    };

    this.notifyListeners('walls');

    return this.state.walls[index];
  }

  /**
   * Remove wall
   *
   * @param {string} id - Wall ID
   * @returns {boolean} True if removed, false if not found
   */
  removeWall(id) {
    const initialLength = this.state.walls.length;
    this.state.walls = this.state.walls.filter(wall => wall.id !== id);

    if (this.state.walls.length < initialLength) {
      if (this.state.selectedWall === id) {
        this.state.selectedWall = null;
      }

      this.notifyListeners('walls');
      return true;
    }

    return false;
  }

  /**
   * Get all walls
   *
   * @returns {Array} Array of walls
   */
  getWalls() {
    return [...this.state.walls];
  }

  /**
   * Set hardware database
   *
   * @param {Object} database - Hardware database
   */
  setHardwareDatabase(database) {
    this.state.hardwareDatabase = database;
  }

  /**
   * Get hardware database
   *
   * @returns {Object|null} Hardware database
   */
  getHardwareDatabase() {
    return this.state.hardwareDatabase;
  }

  /**
   * Get hardware model by vendor and model ID
   *
   * @param {string} vendorId - Vendor ID
   * @param {string} modelId - Model ID
   * @returns {Object|null} Hardware model or null if not found
   */
  getHardwareModel(vendorId, modelId) {
    if (!this.state.hardwareDatabase) {
      return null;
    }

    const vendor = this.state.hardwareDatabase.vendors?.[vendorId];
    if (!vendor) {
      return null;
    }

    const model = vendor.models?.[modelId];
    if (!model) {
      return null;
    }

    return {
      ...model,
      vendor: vendorId,
      model: modelId
    };
  }

  /**
   * Update simulation settings
   *
   * @param {Object} settings - Simulation settings to update
   */
  updateSimulationSettings(settings) {
    this.state.simulation = {
      ...this.state.simulation,
      ...settings
    };

    this.notifyListeners('simulation');
  }

  /**
   * Get simulation settings
   *
   * @returns {Object} Simulation settings
   */
  getSimulationSettings() {
    return { ...this.state.simulation };
  }

  /**
   * Set heatmap data
   *
   * @param {Array} heatmapData - 2D array of signal strength values
   */
  setHeatmapData(heatmapData) {
    this.state.simulation.heatmapData = heatmapData;
    this.notifyListeners('simulation');
  }

  /**
   * Clear heatmap data
   */
  clearHeatmapData() {
    this.state.simulation.heatmapData = null;
    this.state.simulation.isSimulating = false;
    this.notifyListeners('simulation');
  }

  /**
   * Export project to JSON
   *
   * @returns {Object} Project data in portable JSON format
   */
  exportProject() {
    const now = new Date().toISOString();

    return {
      version: '1.0',
      projectName: this.state.project.name,
      createdDate: this.state.project.createdDate || now,
      lastModified: now,
      floorPlan: {
        filename: this.state.floorPlan.filename,
        imageData: this.state.floorPlan.imageData,
        width: this.state.floorPlan.width,
        height: this.state.floorPlan.height
      },
      calibration: {
        pixelsPerUnit: this.state.calibration.pixelsPerUnit,
        scaleUnit: this.state.calibration.scaleUnit,
        calibrationPoints: this.state.calibration.calibrationPoints,
        realWorldDistance: this.state.calibration.realWorldDistance
      },
      accessPoints: this.state.accessPoints.map(ap => ({
        id: ap.id,
        x: ap.x,
        y: ap.y,
        pattern: ap.pattern,
        txPower: ap.txPower,
        gain: ap.gain,
        frequency: ap.frequency,
        beamwidth: ap.beamwidth,
        orientation: ap.orientation,
        vendor: ap.vendor,
        model: ap.model,
        customName: ap.customName || ap.name
      })),
      walls: this.state.walls.map(wall => ({
        id: wall.id,
        start: wall.start,
        end: wall.end,
        material: wall.material,
        thickness: wall.thickness
      })),
      settings: {
        noiseFloor: this.state.simulation.noiseFloor,
        rfOpacity: this.state.simulation.rfOpacity
      }
    };
  }

  /**
   * Import project from JSON
   *
   * @param {Object} projectData - Project data in JSON format
   * @throws {Error} If project data is invalid
   */
  importProject(projectData) {
    if (!projectData || typeof projectData !== 'object') {
      throw new Error('Invalid project data');
    }

    if (projectData.version !== '1.0') {
      throw new Error(`Unsupported project version: ${projectData.version}`);
    }

    // Clear existing state
    this.clearFloorPlan();
    this.clearCalibration();
    this.state.accessPoints = [];
    this.state.walls = [];

    // Load floor plan
    if (projectData.floorPlan) {
      this.loadFloorPlan(projectData.floorPlan);
    }

    // Load calibration
    if (projectData.calibration) {
      this.setCalibration(projectData.calibration);
    }

    // Load access points
    if (Array.isArray(projectData.accessPoints)) {
      this.state.accessPoints = projectData.accessPoints;
      this.idCounters.ap = Math.max(
        0,
        ...projectData.accessPoints.map(ap => {
          const match = ap.id.match(/^ap-(\d+)$/);
          return match ? parseInt(match[1], 10) : 0;
        })
      );
    }

    // Load walls
    if (Array.isArray(projectData.walls)) {
      this.state.walls = projectData.walls;
      this.idCounters.wall = Math.max(
        0,
        ...projectData.walls.map(wall => {
          const match = wall.id.match(/^wall-(\d+)$/);
          return match ? parseInt(match[1], 10) : 0;
        })
      );
    }

    // Load settings
    if (projectData.settings) {
      this.updateSimulationSettings(projectData.settings);
    }

    // Update project metadata
    this.state.project = {
      name: projectData.projectName || 'Imported Project',
      createdDate: projectData.createdDate,
      lastModified: projectData.lastModified
    };

    // Notify all listeners
    this.notifyListeners('floorPlan');
    this.notifyListeners('calibration');
    this.notifyListeners('accessPoints');
    this.notifyListeners('walls');
    this.notifyListeners('simulation');
    this.notifyListeners('project');
  }

  /**
   * Clear all state (reset to initial)
   */
  reset() {
    this.clearFloorPlan();
    this.clearCalibration();
    this.state.accessPoints = [];
    this.state.walls = [];
    this.state.selectedAP = null;
    this.state.selectedWall = null;
    this.clearHeatmapData();
    this.state.mode = APP_MODES.PREVIEW;
    this.idCounters.ap = 0;
    this.idCounters.wall = 0;

    // Notify all listeners
    Object.keys(this.listeners).forEach(key => {
      this.notifyListeners(key);
    });
  }
}

// Export singleton instance
const stateManager = new RFStateManager();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { RFStateManager, stateManager, APP_MODES };
} else {
  window.RFStateManager = RFStateManager;
  window.rfStateManager = stateManager;
  window.APP_MODES = APP_MODES;
}
