/**
 * Data Structures and JSON Schemas for RF Predictive Modeling Tool
 *
 * This module defines all core data structures, JSON schemas, and
 * validation utilities for the RF simulation application.
 *
 * @module RFDataStructures
 * @version 1.0.0
 * @author JavaScript Lead - RF Predictive Modeling Tool
 */

'use strict';

/**
 * JSON Schema for Hardware Database
 *
 * This schema validates the wifi_hardware.json file structure
 */
const HARDWARE_DATABASE_SCHEMA = Object.freeze({
  $schema: 'http://json-schema.org/draft-07/schema#',
  type: 'object',
  required: ['version', 'vendors'],
  properties: {
    version: {
      type: 'string',
      pattern: '^\\d+\\.\\d+$'
    },
    lastUpdated: {
      type: 'string',
      format: 'date'
    },
    vendors: {
      type: 'object',
      patternProperties: {
        '^[a-z0-9_]+$': {
          type: 'object',
          required: ['name', 'models'],
          properties: {
            name: { type: 'string', minLength: 1 },
            models: {
              type: 'object',
              patternProperties: {
                '^[A-Z0-9-]+$': {
                  type: 'object',
                  required: ['name', 'pattern', 'txPower', 'gain', 'frequency', 'beamwidth'],
                  properties: {
                    name: { type: 'string', minLength: 1 },
                    pattern: { enum: ['omni', 'directional'] },
                    txPower: { type: 'number', minimum: 0, maximum: 30 },
                    gain: { type: 'number', minimum: 0, maximum: 20 },
                    frequency: {
                      type: 'array',
                      items: { type: 'number', enum: [2400, 5000, 6000] },
                      minItems: 1
                    },
                    beamwidth: { type: 'number', minimum: 30, maximum: 360 },
                    description: { type: 'string' },
                    datasheet: { type: 'string', format: 'uri' }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
});

/**
 * JSON Schema for Project Save/Load Format
 */
const PROJECT_SCHEMA = Object.freeze({
  $schema: 'http://json-schema.org/draft-07/schema#',
  type: 'object',
  required: ['version', 'projectName'],
  properties: {
    version: { type: 'string', const: '1.0' },
    projectName: { type: 'string', minLength: 1, maxLength: 100 },
    createdDate: { type: 'string', format: 'date-time' },
    lastModified: { type: 'string', format: 'date-time' },
    floorPlan: {
      type: 'object',
      properties: {
        filename: { type: 'string' },
        imageData: { type: 'string', pattern: '^data:image\\/(png|jpeg|jpg|gif|webp);base64,' },
        width: { type: 'number', minimum: 1 },
        height: { type: 'number', minimum: 1 }
      }
    },
    calibration: {
      type: 'object',
      required: ['pixelsPerUnit', 'scaleUnit'],
      properties: {
        pixelsPerUnit: { type: 'number', minimum: 0.1 },
        scaleUnit: { enum: ['meters', 'feet'] },
        calibrationPoints: {
          type: 'array',
          items: {
            type: 'object',
            required: ['x', 'y'],
            properties: {
              x: { type: 'number' },
              y: { type: 'number' }
            }
          },
          minItems: 2,
          maxItems: 2
        },
        realWorldDistance: { type: 'number', minimum: 0.1 }
      }
    },
    accessPoints: {
      type: 'array',
      items: {
        type: 'object',
        required: ['id', 'x', 'y', 'pattern', 'txPower', 'gain', 'frequency', 'beamwidth'],
        properties: {
          id: { type: 'string', pattern: '^ap-\\d+$' },
          x: { type: 'number' },
          y: { type: 'number' },
          pattern: { enum: ['omni', 'directional'] },
          txPower: { type: 'number', minimum: 0, maximum: 30 },
          gain: { type: 'number', minimum: 0, maximum: 20 },
          frequency: { type: 'number', enum: [2400, 5000, 6000] },
          beamwidth: { type: 'number', minimum: 30, maximum: 360 },
          orientation: { type: 'number', minimum: 0, maximum: 359 },
          vendor: { type: 'string' },
          model: { type: 'string' },
          customName: { type: 'string', maxLength: 50 }
        }
      }
    },
    walls: {
      type: 'array',
      items: {
        type: 'object',
        required: ['id', 'start', 'end', 'material'],
        properties: {
          id: { type: 'string', pattern: '^wall-\\d+$' },
          start: {
            type: 'object',
            required: ['x', 'y'],
            properties: { x: { type: 'number' }, y: { type: 'number' } }
          },
          end: {
            type: 'object',
            required: ['x', 'y'],
            properties: { x: { type: 'number' }, y: { type: 'number' } }
          },
          material: { enum: ['drywall', 'concrete', 'brick', 'glass', 'metal'] },
          thickness: { type: 'number', minimum: 1, maximum: 100 }
        }
      }
    },
    settings: {
      type: 'object',
      properties: {
        noiseFloor: { type: 'number', minimum: -120, maximum: -30 },
        rfOpacity: { type: 'number', minimum: 0, maximum: 1 }
      }
    }
  }
});

/**
 * Default access point template
 */
const DEFAULT_ACCESS_POINT = Object.freeze({
  pattern: 'omni',
  txPower: 20,
  gain: 4,
  frequency: 5000,
  beamwidth: 360,
  orientation: 0,
  vendor: 'generic',
  model: 'generic',
  name: 'Generic AP'
});

/**
 * Default wall template
 */
const DEFAULT_WALL = Object.freeze({
  material: 'drywall',
  thickness: 4
});

/**
 * Default calibration settings
 */
const DEFAULT_CALIBRATION = Object.freeze({
  scaleUnit: 'meters',
  pixelsPerUnit: null,
  isCalibrated: false
});

/**
 * Default simulation settings
 */
const DEFAULT_SIMULATION_SETTINGS = Object.freeze({
  noiseFloor: -90,
  rfOpacity: 0.6,
  gridResolution: 10
});

/**
 * Create a new access point object
 *
 * @param {number} x - X coordinate in pixels
 * @param {number} y - Y coordinate in pixels
 * @param {Object} hardwareModel - Hardware model from database (optional)
 * @param {Object} overrides - Property overrides (optional)
 * @returns {Object} Access point configuration
 */
function createAccessPoint(x, y, hardwareModel = null, overrides = {}) {
  const base = hardwareModel || DEFAULT_ACCESS_POINT;

  return {
    x,
    y,
    pattern: base.pattern,
    txPower: base.txPower,
    gain: base.gain,
    frequency: Array.isArray(base.frequency) ? base.frequency[0] : base.frequency,
    beamwidth: base.beamwidth,
    orientation: base.pattern === 'directional' ? 0 : 0,
    vendor: base.vendor || 'generic',
    model: base.model || 'generic',
    name: base.name || 'Generic AP',
    ...overrides
  };
}

/**
 * Create a new wall object
 *
 * @param {Object} start - Starting point {x, y}
 * @param {Object} end - Ending point {x, y}
 * @param {string} material - Wall material type
 * @param {number} thickness - Wall thickness (optional)
 * @returns {Object} Wall configuration
 */
function createWall(start, end, material = 'drywall', thickness = 4) {
  return {
    start: { x: start.x, y: start.y },
    end: { x: end.x, y: end.y },
    material,
    thickness
  };
}

/**
 * Validate access point data against schema
 *
 * @param {Object} ap - Access point object
 * @returns {Object} Validation result {valid: boolean, errors: string[]}
 */
function validateAccessPointData(ap) {
  const errors = [];

  if (!ap || typeof ap !== 'object') {
    return { valid: false, errors: ['Access point must be an object'] };
  }

  // Required fields
  const requiredFields = ['x', 'y', 'pattern', 'txPower', 'gain', 'frequency', 'beamwidth'];
  for (const field of requiredFields) {
    if (!(field in ap)) {
      errors.push(`Missing required field: ${field}`);
    }
  }

  // Type and range validations
  if (typeof ap.x !== 'number' || !Number.isFinite(ap.x)) {
    errors.push('x must be a finite number');
  }

  if (typeof ap.y !== 'number' || !Number.isFinite(ap.y)) {
    errors.push('y must be a finite number');
  }

  if (!['omni', 'directional'].includes(ap.pattern)) {
    errors.push('pattern must be "omni" or "directional"');
  }

  if (typeof ap.txPower !== 'number' || ap.txPower < 0 || ap.txPower > 30) {
    errors.push('txPower must be between 0 and 30 dBm');
  }

  if (typeof ap.gain !== 'number' || ap.gain < 0 || ap.gain > 20) {
    errors.push('gain must be between 0 and 20 dBi');
  }

  if (typeof ap.frequency !== 'number' || ![2400, 5000, 6000].includes(ap.frequency)) {
    errors.push('frequency must be 2400, 5000, or 6000 MHz');
  }

  if (typeof ap.beamwidth !== 'number' || ap.beamwidth < 30 || ap.beamwidth > 360) {
    errors.push('beamwidth must be between 30 and 360 degrees');
  }

  if (ap.pattern === 'directional') {
    if ('orientation' in ap && (typeof ap.orientation !== 'number' || ap.orientation < 0 || ap.orientation >= 360)) {
      errors.push('orientation must be between 0 and 359 degrees');
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate wall data against schema
 *
 * @param {Object} wall - Wall object
 * @returns {Object} Validation result {valid: boolean, errors: string[]}
 */
function validateWallData(wall) {
  const errors = [];

  if (!wall || typeof wall !== 'object') {
    return { valid: false, errors: ['Wall must be an object'] };
  }

  // Validate start point
  if (!wall.start || typeof wall.start !== 'object') {
    errors.push('start point is required');
  } else {
    if (typeof wall.start.x !== 'number' || !Number.isFinite(wall.start.x)) {
      errors.push('start.x must be a finite number');
    }
    if (typeof wall.start.y !== 'number' || !Number.isFinite(wall.start.y)) {
      errors.push('start.y must be a finite number');
    }
  }

  // Validate end point
  if (!wall.end || typeof wall.end !== 'object') {
    errors.push('end point is required');
  } else {
    if (typeof wall.end.x !== 'number' || !Number.isFinite(wall.end.x)) {
      errors.push('end.x must be a finite number');
    }
    if (typeof wall.end.y !== 'number' || !Number.isFinite(wall.end.y)) {
      errors.push('end.y must be a finite number');
    }
  }

  // Validate material
  const validMaterials = ['drywall', 'concrete', 'brick', 'glass', 'metal'];
  if (!validMaterials.includes(wall.material)) {
    errors.push(`material must be one of: ${validMaterials.join(', ')}`);
  }

  // Validate thickness (optional)
  if ('thickness' in wall) {
    if (typeof wall.thickness !== 'number' || wall.thickness < 1 || wall.thickness > 100) {
      errors.push('thickness must be between 1 and 100');
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate calibration data
 *
 * @param {Object} calibration - Calibration object
 * @returns {Object} Validation result {valid: boolean, errors: string[]}
 */
function validateCalibrationData(calibration) {
  const errors = [];

  if (!calibration || typeof calibration !== 'object') {
    return { valid: false, errors: ['Calibration must be an object'] };
  }

  if (typeof calibration.pixelsPerUnit !== 'number' || calibration.pixelsPerUnit <= 0) {
    errors.push('pixelsPerUnit must be a positive number');
  }

  if (!['meters', 'feet'].includes(calibration.scaleUnit)) {
    errors.push('scaleUnit must be "meters" or "feet"');
  }

  if (calibration.calibrationPoints) {
    if (!Array.isArray(calibration.calibrationPoints) || calibration.calibrationPoints.length !== 2) {
      errors.push('calibrationPoints must be an array with exactly 2 points');
    } else {
      calibration.calibrationPoints.forEach((point, index) => {
        if (typeof point.x !== 'number' || typeof point.y !== 'number') {
          errors.push(`calibrationPoints[${index}] must have numeric x and y properties`);
        }
      });
    }
  }

  if (calibration.realWorldDistance !== undefined) {
    if (typeof calibration.realWorldDistance !== 'number' || calibration.realWorldDistance <= 0) {
      errors.push('realWorldDistance must be a positive number');
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Validate project data for import
 *
 * @param {Object} project - Project object
 * @returns {Object} Validation result {valid: boolean, errors: string[]}
 */
function validateProjectData(project) {
  const errors = [];

  if (!project || typeof project !== 'object') {
    return { valid: false, errors: ['Project must be an object'] };
  }

  if (project.version !== '1.0') {
    errors.push(`Unsupported project version: ${project.version}`);
  }

  if (!project.projectName || typeof project.projectName !== 'string') {
    errors.push('projectName is required and must be a string');
  }

  // Validate calibration if present
  if (project.calibration) {
    const calibrationValidation = validateCalibrationData(project.calibration);
    if (!calibrationValidation.valid) {
      errors.push(...calibrationValidation.errors.map(e => `calibration: ${e}`));
    }
  }

  // Validate access points if present
  if (project.accessPoints) {
    if (!Array.isArray(project.accessPoints)) {
      errors.push('accessPoints must be an array');
    } else {
      project.accessPoints.forEach((ap, index) => {
        const apValidation = validateAccessPointData(ap);
        if (!apValidation.valid) {
          errors.push(...apValidation.errors.map(e => `accessPoints[${index}]: ${e}`));
        }
      });
    }
  }

  // Validate walls if present
  if (project.walls) {
    if (!Array.isArray(project.walls)) {
      errors.push('walls must be an array');
    } else {
      project.walls.forEach((wall, index) => {
        const wallValidation = validateWallData(wall);
        if (!wallValidation.valid) {
          errors.push(...wallValidation.errors.map(e => `walls[${index}]: ${e}`));
        }
      });
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Sanitize and normalize access point data
 *
 * @param {Object} ap - Access point object
 * @returns {Object} Sanitized access point
 */
function sanitizeAccessPoint(ap) {
  return {
    x: Number(ap.x) || 0,
    y: Number(ap.y) || 0,
    pattern: ['omni', 'directional'].includes(ap.pattern) ? ap.pattern : 'omni',
    txPower: Math.max(0, Math.min(30, Number(ap.txPower) || 20)),
    gain: Math.max(0, Math.min(20, Number(ap.gain) || 4)),
    frequency: [2400, 5000, 6000].includes(ap.frequency) ? ap.frequency : 5000,
    beamwidth: Math.max(30, Math.min(360, Number(ap.beamwidth) || 360)),
    orientation: Math.max(0, Math.min(359, Number(ap.orientation) || 0)),
    vendor: ap.vendor || 'generic',
    model: ap.model || 'generic',
    name: ap.name || 'Generic AP',
    customName: ap.customName || null
  };
}

/**
 * Sanitize and normalize wall data
 *
 * @param {Object} wall - Wall object
 * @returns {Object} Sanitized wall
 */
function sanitizeWall(wall) {
  const validMaterials = ['drywall', 'concrete', 'brick', 'glass', 'metal'];

  return {
    start: {
      x: Number(wall.start?.x) || 0,
      y: Number(wall.start?.y) || 0
    },
    end: {
      x: Number(wall.end?.x) || 0,
      y: Number(wall.end?.y) || 0
    },
    material: validMaterials.includes(wall.material) ? wall.material : 'drywall',
    thickness: Math.max(1, Math.min(100, Number(wall.thickness) || 4))
  };
}

// Export all schemas, defaults, and utilities
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    HARDWARE_DATABASE_SCHEMA,
    PROJECT_SCHEMA,
    DEFAULT_ACCESS_POINT,
    DEFAULT_WALL,
    DEFAULT_CALIBRATION,
    DEFAULT_SIMULATION_SETTINGS,
    createAccessPoint,
    createWall,
    validateAccessPointData,
    validateWallData,
    validateCalibrationData,
    validateProjectData,
    sanitizeAccessPoint,
    sanitizeWall
  };
} else {
  window.RFDataStructures = {
    HARDWARE_DATABASE_SCHEMA,
    PROJECT_SCHEMA,
    DEFAULT_ACCESS_POINT,
    DEFAULT_WALL,
    DEFAULT_CALIBRATION,
    DEFAULT_SIMULATION_SETTINGS,
    createAccessPoint,
    createWall,
    validateAccessPointData,
    validateWallData,
    validateCalibrationData,
    validateProjectData,
    sanitizeAccessPoint,
    sanitizeWall
  };
}
