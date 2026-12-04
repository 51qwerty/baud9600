/**
 * RF Simulation Engine for WiFi Predictive Modeling Tool
 *
 * This module implements the core RF propagation calculations including:
 * - Free Space Path Loss (FSPL) calculations
 * - Ray tracing with wall intersection detection
 * - Signal strength (RSSI) computation
 * - Wall attenuation accumulation
 *
 * @module RFSimulationEngine
 * @version 1.0.0
 * @author JavaScript Lead - RF Predictive Modeling Tool
 */

'use strict';

/**
 * Wall material types with their attenuation coefficients in dB
 * These values represent typical signal loss when penetrating various materials
 */
const WALL_TYPES = Object.freeze({
  drywall: { attenuation_db: 3, color: '#9CA3AF', name: 'Drywall' },
  concrete: { attenuation_db: 12, color: '#6B7280', name: 'Concrete' },
  brick: { attenuation_db: 8, color: '#DC2626', name: 'Brick' },
  glass: { attenuation_db: 2, color: '#60A5FA', name: 'Glass' },
  metal: { attenuation_db: 20, color: '#78716C', name: 'Metal' }
});

/**
 * RF calculation constants
 */
const RF_CONSTANTS = Object.freeze({
  // FSPL constant for meters: 27.55 dB
  FSPL_CONSTANT_METERS: 27.55,
  // FSPL constant for feet: 36.58 dB
  FSPL_CONSTANT_FEET: 36.58,
  // Speed of light in m/s
  SPEED_OF_LIGHT: 299792458,
  // Default noise floor in dBm
  DEFAULT_NOISE_FLOOR: -90,
  // Minimum valid transmit power in dBm
  MIN_TX_POWER: 0,
  // Maximum valid transmit power in dBm
  MAX_TX_POWER: 30,
  // Minimum valid gain in dBi
  MIN_GAIN: 0,
  // Maximum valid gain in dBi
  MAX_GAIN: 20
});

/**
 * Signal strength thresholds for visualization
 */
const SIGNAL_THRESHOLDS = Object.freeze({
  excellent: { min: -30, max: -60, color: '#22C55E', label: 'Excellent' },
  good: { min: -60, max: -75, color: '#EAB308', label: 'Good' },
  fair: { min: -75, max: -85, color: '#F59E0B', label: 'Fair' },
  poor: { min: -85, max: -100, color: '#EF4444', label: 'Poor' }
});

/**
 * Calculate Free Space Path Loss (FSPL) in dB
 *
 * Formula: FSPL(dB) = 20 log₁₀(d) + 20 log₁₀(f) + K
 * Where:
 *   d = distance in meters or feet
 *   f = frequency in MHz
 *   K = 27.55 (meters) or 36.58 (feet)
 *
 * @param {number} distance - Distance between transmitter and receiver
 * @param {number} frequency - Frequency in MHz (e.g., 2400, 5000, 6000)
 * @param {string} unit - Distance unit ('meters' or 'feet')
 * @returns {number} Path loss in dB
 * @throws {Error} If distance is <= 0 or frequency is invalid
 */
function calculateFSPL(distance, frequency, unit = 'meters') {
  if (distance <= 0) {
    throw new Error('Distance must be greater than 0');
  }

  if (frequency <= 0 || !Number.isFinite(frequency)) {
    throw new Error('Frequency must be a positive finite number');
  }

  const constant = unit === 'feet'
    ? RF_CONSTANTS.FSPL_CONSTANT_FEET
    : RF_CONSTANTS.FSPL_CONSTANT_METERS;

  // FSPL = 20 * log10(distance) + 20 * log10(frequency) + constant
  const fspl = 20 * Math.log10(distance) + 20 * Math.log10(frequency) + constant;

  return fspl;
}

/**
 * Calculate Received Signal Strength Indicator (RSSI) in dBm
 *
 * Formula: RSSI = TxPower + Gain - FSPL - Σ(WallAttenuation)
 *
 * @param {number} txPower - Transmit power in dBm
 * @param {number} gain - Antenna gain in dBi
 * @param {number} fspl - Free space path loss in dB
 * @param {number} wallAttenuation - Sum of all wall attenuation in dB (default 0)
 * @returns {number} RSSI in dBm
 * @throws {Error} If input parameters are invalid
 */
function calculateRSSI(txPower, gain, fspl, wallAttenuation = 0) {
  if (!Number.isFinite(txPower) || !Number.isFinite(gain) || !Number.isFinite(fspl)) {
    throw new Error('All parameters must be finite numbers');
  }

  if (txPower < RF_CONSTANTS.MIN_TX_POWER || txPower > RF_CONSTANTS.MAX_TX_POWER) {
    throw new Error(`Transmit power must be between ${RF_CONSTANTS.MIN_TX_POWER} and ${RF_CONSTANTS.MAX_TX_POWER} dBm`);
  }

  if (gain < RF_CONSTANTS.MIN_GAIN || gain > RF_CONSTANTS.MAX_GAIN) {
    throw new Error(`Gain must be between ${RF_CONSTANTS.MIN_GAIN} and ${RF_CONSTANTS.MAX_GAIN} dBi`);
  }

  const rssi = txPower + gain - fspl - wallAttenuation;

  return rssi;
}

/**
 * Calculate Euclidean distance between two points
 *
 * @param {Object} point1 - First point with x, y properties
 * @param {Object} point2 - Second point with x, y properties
 * @returns {number} Distance in pixels (or calibrated units)
 */
function calculateDistance(point1, point2) {
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Detect intersection between a ray and a line segment (wall)
 * Uses parametric line intersection algorithm
 *
 * @param {Object} rayStart - Ray starting point {x, y}
 * @param {Object} rayEnd - Ray ending point {x, y}
 * @param {Object} wallStart - Wall starting point {x, y}
 * @param {Object} wallEnd - Wall ending point {x, y}
 * @returns {Object|null} Intersection point {x, y} or null if no intersection
 */
function detectWallIntersection(rayStart, rayEnd, wallStart, wallEnd) {
  const x1 = rayStart.x;
  const y1 = rayStart.y;
  const x2 = rayEnd.x;
  const y2 = rayEnd.y;
  const x3 = wallStart.x;
  const y3 = wallStart.y;
  const x4 = wallEnd.x;
  const y4 = wallEnd.y;

  // Calculate denominators for parametric equations
  const denominator = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);

  // Lines are parallel or coincident
  if (Math.abs(denominator) < 1e-10) {
    return null;
  }

  // Calculate parametric t and u values
  const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denominator;
  const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / denominator;

  // Check if intersection occurs within both line segments
  if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
    // Calculate intersection point
    const intersectionX = x1 + t * (x2 - x1);
    const intersectionY = y1 + t * (y2 - y1);

    return { x: intersectionX, y: intersectionY };
  }

  return null;
}

/**
 * Calculate total wall attenuation along a ray path
 *
 * @param {Object} rayStart - Ray starting point {x, y}
 * @param {Object} rayEnd - Ray ending point {x, y}
 * @param {Array} walls - Array of wall objects with {start, end, material} properties
 * @returns {Object} Object containing totalAttenuation (dB) and intersectedWalls array
 */
function calculateWallAttenuation(rayStart, rayEnd, walls) {
  let totalAttenuation = 0;
  const intersectedWalls = [];

  for (const wall of walls) {
    const intersection = detectWallIntersection(
      rayStart,
      rayEnd,
      wall.start,
      wall.end
    );

    if (intersection) {
      const wallType = WALL_TYPES[wall.material] || WALL_TYPES.drywall;
      const attenuation = wallType.attenuation_db;

      totalAttenuation += attenuation;
      intersectedWalls.push({
        wall,
        intersection,
        attenuation
      });
    }
  }

  return {
    totalAttenuation,
    intersectedWalls
  };
}

/**
 * Calculate signal strength at a specific point from an access point
 *
 * @param {Object} accessPoint - AP configuration {x, y, txPower, gain, frequency, pattern, beamwidth, orientation}
 * @param {Object} targetPoint - Target point {x, y}
 * @param {Array} walls - Array of wall objects
 * @param {Object} calibration - Calibration data {pixelsPerUnit, scaleUnit}
 * @returns {Object} Signal strength data {rssi, fspl, wallAttenuation, distance, withinBeam}
 */
function calculateSignalStrength(accessPoint, targetPoint, walls, calibration) {
  // Calculate pixel distance
  const pixelDistance = calculateDistance(
    { x: accessPoint.x, y: accessPoint.y },
    targetPoint
  );

  // Convert to real-world distance
  const realWorldDistance = pixelDistance / calibration.pixelsPerUnit;

  // Validate minimum distance (avoid division by zero and unrealistic values)
  const distance = Math.max(realWorldDistance, 0.1);

  // Calculate FSPL
  const fspl = calculateFSPL(
    distance,
    accessPoint.frequency,
    calibration.scaleUnit
  );

  // Calculate wall attenuation
  const wallData = calculateWallAttenuation(
    { x: accessPoint.x, y: accessPoint.y },
    targetPoint,
    walls
  );

  // Check if point is within antenna beamwidth (for directional antennas)
  let withinBeam = true;
  if (accessPoint.pattern === 'directional') {
    const angle = Math.atan2(
      targetPoint.y - accessPoint.y,
      targetPoint.x - accessPoint.x
    ) * (180 / Math.PI);

    // Normalize angle to 0-360
    const normalizedAngle = (angle + 360) % 360;
    const apOrientation = (accessPoint.orientation || 0) % 360;
    const halfBeamwidth = accessPoint.beamwidth / 2;

    // Calculate angle difference considering wrap-around
    let angleDiff = Math.abs(normalizedAngle - apOrientation);
    if (angleDiff > 180) {
      angleDiff = 360 - angleDiff;
    }

    withinBeam = angleDiff <= halfBeamwidth;
  }

  // Calculate RSSI (only if within beam for directional antennas)
  const rssi = withinBeam
    ? calculateRSSI(
        accessPoint.txPower,
        accessPoint.gain,
        fspl,
        wallData.totalAttenuation
      )
    : -Infinity;

  return {
    rssi,
    fspl,
    wallAttenuation: wallData.totalAttenuation,
    distance,
    withinBeam,
    intersectedWalls: wallData.intersectedWalls
  };
}

/**
 * Generate a heatmap grid of signal strength values
 *
 * @param {Array} accessPoints - Array of AP configurations
 * @param {Array} walls - Array of wall objects
 * @param {Object} calibration - Calibration data
 * @param {Object} canvasDimensions - Canvas size {width, height}
 * @param {number} gridResolution - Grid cell size in pixels (default 10)
 * @param {number} noiseFloor - Minimum signal threshold in dBm (default -90)
 * @returns {Array} 2D array of signal strength values
 */
function generateHeatmap(
  accessPoints,
  walls,
  calibration,
  canvasDimensions,
  gridResolution = 10,
  noiseFloor = RF_CONSTANTS.DEFAULT_NOISE_FLOOR
) {
  const { width, height } = canvasDimensions;
  const cols = Math.ceil(width / gridResolution);
  const rows = Math.ceil(height / gridResolution);

  const heatmap = Array(rows).fill(null).map(() => Array(cols).fill(noiseFloor));

  // Calculate signal strength for each grid cell
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * gridResolution + gridResolution / 2;
      const y = row * gridResolution + gridResolution / 2;

      let maxRSSI = noiseFloor;

      // Find strongest signal from all APs
      for (const ap of accessPoints) {
        const signal = calculateSignalStrength(
          ap,
          { x, y },
          walls,
          calibration
        );

        if (signal.rssi > maxRSSI) {
          maxRSSI = signal.rssi;
        }
      }

      heatmap[row][col] = maxRSSI;
    }
  }

  return heatmap;
}

/**
 * Get color for a given RSSI value based on signal strength thresholds
 *
 * @param {number} rssi - RSSI value in dBm
 * @param {number} opacity - Opacity value between 0 and 1
 * @returns {string} RGBA color string
 */
function getRSSIColor(rssi, opacity = 0.6) {
  let color = SIGNAL_THRESHOLDS.poor.color;

  if (rssi >= SIGNAL_THRESHOLDS.excellent.min) {
    color = SIGNAL_THRESHOLDS.excellent.color;
  } else if (rssi >= SIGNAL_THRESHOLDS.good.min) {
    color = SIGNAL_THRESHOLDS.good.color;
  } else if (rssi >= SIGNAL_THRESHOLDS.fair.min) {
    color = SIGNAL_THRESHOLDS.fair.color;
  }

  // Convert hex to RGB and add opacity
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);

  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

/**
 * Validate access point configuration
 *
 * @param {Object} ap - Access point configuration
 * @returns {Object} Validation result {valid: boolean, errors: string[]}
 */
function validateAccessPoint(ap) {
  const errors = [];

  if (!ap) {
    return { valid: false, errors: ['Access point object is required'] };
  }

  if (typeof ap.x !== 'number' || !Number.isFinite(ap.x)) {
    errors.push('Invalid x coordinate');
  }

  if (typeof ap.y !== 'number' || !Number.isFinite(ap.y)) {
    errors.push('Invalid y coordinate');
  }

  if (typeof ap.txPower !== 'number' || ap.txPower < RF_CONSTANTS.MIN_TX_POWER || ap.txPower > RF_CONSTANTS.MAX_TX_POWER) {
    errors.push(`Transmit power must be between ${RF_CONSTANTS.MIN_TX_POWER} and ${RF_CONSTANTS.MAX_TX_POWER} dBm`);
  }

  if (typeof ap.gain !== 'number' || ap.gain < RF_CONSTANTS.MIN_GAIN || ap.gain > RF_CONSTANTS.MAX_GAIN) {
    errors.push(`Gain must be between ${RF_CONSTANTS.MIN_GAIN} and ${RF_CONSTANTS.MAX_GAIN} dBi`);
  }

  if (typeof ap.frequency !== 'number' || ![2400, 5000, 6000].includes(ap.frequency)) {
    errors.push('Frequency must be 2400, 5000, or 6000 MHz');
  }

  if (!['omni', 'directional'].includes(ap.pattern)) {
    errors.push('Pattern must be "omni" or "directional"');
  }

  if (ap.pattern === 'directional') {
    if (typeof ap.beamwidth !== 'number' || ap.beamwidth < 30 || ap.beamwidth > 360) {
      errors.push('Beamwidth must be between 30 and 360 degrees for directional antennas');
    }

    if (typeof ap.orientation !== 'number' || ap.orientation < 0 || ap.orientation >= 360) {
      errors.push('Orientation must be between 0 and 359 degrees');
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
 * @param {Object} calibration - Calibration configuration
 * @returns {Object} Validation result {valid: boolean, errors: string[]}
 */
function validateCalibration(calibration) {
  const errors = [];

  if (!calibration) {
    return { valid: false, errors: ['Calibration object is required'] };
  }

  if (typeof calibration.pixelsPerUnit !== 'number' || calibration.pixelsPerUnit <= 0) {
    errors.push('Pixels per unit must be a positive number');
  }

  if (!['meters', 'feet'].includes(calibration.scaleUnit)) {
    errors.push('Scale unit must be "meters" or "feet"');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

// Export all functions and constants
if (typeof module !== 'undefined' && module.exports) {
  // Node.js environment
  module.exports = {
    WALL_TYPES,
    RF_CONSTANTS,
    SIGNAL_THRESHOLDS,
    calculateFSPL,
    calculateRSSI,
    calculateDistance,
    detectWallIntersection,
    calculateWallAttenuation,
    calculateSignalStrength,
    generateHeatmap,
    getRSSIColor,
    validateAccessPoint,
    validateCalibration
  };
} else {
  // Browser environment - attach to window
  window.RFSimulationEngine = {
    WALL_TYPES,
    RF_CONSTANTS,
    SIGNAL_THRESHOLDS,
    calculateFSPL,
    calculateRSSI,
    calculateDistance,
    detectWallIntersection,
    calculateWallAttenuation,
    calculateSignalStrength,
    generateHeatmap,
    getRSSIColor,
    validateAccessPoint,
    validateCalibration
  };
}
