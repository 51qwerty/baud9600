/**
 * Validation Tests for RF Simulation Engine
 *
 * This file demonstrates the mathematical accuracy and correctness
 * of the RF simulation engine calculations.
 *
 * Run in browser console or Node.js to verify implementation.
 *
 * @module RFValidationTests
 * @version 1.0.0
 */

'use strict';

// Import modules (adjust for browser or Node.js)
if (typeof window === 'undefined') {
  // Node.js environment
  const rfEngine = require('./rf-simulation-engine.js');
  const rfData = require('./rf-data-structures.js');
  var { calculateFSPL, calculateRSSI, detectWallIntersection, calculateWallAttenuation, WALL_TYPES } = rfEngine;
  var { createAccessPoint, validateAccessPointData } = rfData;
}

/**
 * Test Suite: FSPL Calculations
 */
function testFSPLCalculations() {
  console.log('=== Testing FSPL Calculations ===\n');

  // Test 1: 10 meters at 5 GHz
  const test1 = calculateFSPL(10, 5000, 'meters');
  const expected1 = 20 * Math.log10(10) + 20 * Math.log10(5000) + 27.55;
  console.log('Test 1: 10m @ 5GHz');
  console.log(`  Calculated: ${test1.toFixed(2)} dB`);
  console.log(`  Expected:   ${expected1.toFixed(2)} dB`);
  console.log(`  Match: ${Math.abs(test1 - expected1) < 0.01 ? 'PASS' : 'FAIL'}\n`);

  // Test 2: 100 feet at 2.4 GHz
  const test2 = calculateFSPL(100, 2400, 'feet');
  const expected2 = 20 * Math.log10(100) + 20 * Math.log10(2400) + 36.58;
  console.log('Test 2: 100ft @ 2.4GHz');
  console.log(`  Calculated: ${test2.toFixed(2)} dB`);
  console.log(`  Expected:   ${expected2.toFixed(2)} dB`);
  console.log(`  Match: ${Math.abs(test2 - expected2) < 0.01 ? 'PASS' : 'FAIL'}\n`);

  // Test 3: 1 meter at 6 GHz (WiFi 6E)
  const test3 = calculateFSPL(1, 6000, 'meters');
  const expected3 = 20 * Math.log10(1) + 20 * Math.log10(6000) + 27.55;
  console.log('Test 3: 1m @ 6GHz');
  console.log(`  Calculated: ${test3.toFixed(2)} dB`);
  console.log(`  Expected:   ${expected3.toFixed(2)} dB`);
  console.log(`  Match: ${Math.abs(test3 - expected3) < 0.01 ? 'PASS' : 'FAIL'}\n`);

  // Test 4: Error handling - negative distance
  try {
    calculateFSPL(-10, 5000);
    console.log('Test 4: Negative distance - FAIL (should throw error)\n');
  } catch (e) {
    console.log('Test 4: Negative distance error handling - PASS\n');
  }
}

/**
 * Test Suite: RSSI Calculations
 */
function testRSSICalculations() {
  console.log('=== Testing RSSI Calculations ===\n');

  // Test 1: Typical indoor scenario
  const txPower = 20; // dBm
  const gain = 4;     // dBi
  const distance = 10; // meters
  const frequency = 5000; // MHz

  const fspl = calculateFSPL(distance, frequency, 'meters');
  const rssi = calculateRSSI(txPower, gain, fspl, 0);

  console.log('Test 1: 10m indoor, no walls');
  console.log(`  TX Power: ${txPower} dBm`);
  console.log(`  Gain: ${gain} dBi`);
  console.log(`  FSPL: ${fspl.toFixed(2)} dB`);
  console.log(`  RSSI: ${rssi.toFixed(2)} dBm`);
  console.log(`  Expected: ~${(txPower + gain - fspl).toFixed(2)} dBm`);
  console.log(`  Match: ${Math.abs(rssi - (txPower + gain - fspl)) < 0.01 ? 'PASS' : 'FAIL'}\n`);

  // Test 2: With wall attenuation
  const wallAttenuation = 12; // Concrete wall
  const rssi2 = calculateRSSI(txPower, gain, fspl, wallAttenuation);

  console.log('Test 2: 10m indoor, through concrete wall');
  console.log(`  Wall Loss: ${wallAttenuation} dB`);
  console.log(`  RSSI: ${rssi2.toFixed(2)} dBm`);
  console.log(`  Expected: ~${(txPower + gain - fspl - wallAttenuation).toFixed(2)} dBm`);
  console.log(`  Match: ${Math.abs(rssi2 - (txPower + gain - fspl - wallAttenuation)) < 0.01 ? 'PASS' : 'FAIL'}\n`);

  // Test 3: Signal quality assessment
  console.log('Test 3: Signal quality classification');
  console.log(`  RSSI ${rssi.toFixed(1)} dBm: ${getSignalQuality(rssi)}`);
  console.log(`  RSSI ${rssi2.toFixed(1)} dBm: ${getSignalQuality(rssi2)}\n`);
}

/**
 * Test Suite: Wall Intersection Detection
 */
function testWallIntersection() {
  console.log('=== Testing Wall Intersection Detection ===\n');

  // Test 1: Perpendicular intersection
  const ray1Start = { x: 0, y: 50 };
  const ray1End = { x: 100, y: 50 };
  const wall1Start = { x: 50, y: 0 };
  const wall1End = { x: 50, y: 100 };

  const intersection1 = detectWallIntersection(ray1Start, ray1End, wall1Start, wall1End);
  console.log('Test 1: Perpendicular intersection');
  console.log(`  Ray: (${ray1Start.x}, ${ray1Start.y}) → (${ray1End.x}, ${ray1End.y})`);
  console.log(`  Wall: (${wall1Start.x}, ${wall1Start.y}) → (${wall1End.x}, ${wall1End.y})`);
  console.log(`  Intersection: ${intersection1 ? `(${intersection1.x}, ${intersection1.y})` : 'None'}`);
  console.log(`  Expected: (50, 50)`);
  console.log(`  Match: ${intersection1 && intersection1.x === 50 && intersection1.y === 50 ? 'PASS' : 'FAIL'}\n`);

  // Test 2: No intersection (parallel lines)
  const ray2Start = { x: 0, y: 0 };
  const ray2End = { x: 100, y: 0 };
  const wall2Start = { x: 0, y: 10 };
  const wall2End = { x: 100, y: 10 };

  const intersection2 = detectWallIntersection(ray2Start, ray2End, wall2Start, wall2End);
  console.log('Test 2: Parallel lines (no intersection)');
  console.log(`  Intersection: ${intersection2 ? 'Found' : 'None'}`);
  console.log(`  Match: ${intersection2 === null ? 'PASS' : 'FAIL'}\n`);

  // Test 3: Diagonal intersection
  const ray3Start = { x: 0, y: 0 };
  const ray3End = { x: 100, y: 100 };
  const wall3Start = { x: 0, y: 100 };
  const wall3End = { x: 100, y: 0 };

  const intersection3 = detectWallIntersection(ray3Start, ray3End, wall3Start, wall3End);
  console.log('Test 3: Diagonal intersection');
  console.log(`  Intersection: ${intersection3 ? `(${intersection3.x}, ${intersection3.y})` : 'None'}`);
  console.log(`  Expected: (50, 50)`);
  console.log(`  Match: ${intersection3 && Math.abs(intersection3.x - 50) < 0.1 && Math.abs(intersection3.y - 50) < 0.1 ? 'PASS' : 'FAIL'}\n`);

  // Test 4: No intersection (ray doesn't reach wall)
  const ray4Start = { x: 0, y: 50 };
  const ray4End = { x: 40, y: 50 };
  const wall4Start = { x: 50, y: 0 };
  const wall4End = { x: 50, y: 100 };

  const intersection4 = detectWallIntersection(ray4Start, ray4End, wall4Start, wall4End);
  console.log('Test 4: Ray doesn\'t reach wall');
  console.log(`  Intersection: ${intersection4 ? 'Found' : 'None'}`);
  console.log(`  Match: ${intersection4 === null ? 'PASS' : 'FAIL'}\n`);
}

/**
 * Test Suite: Wall Attenuation Accumulation
 */
function testWallAttenuation() {
  console.log('=== Testing Wall Attenuation ===\n');

  const walls = [
    {
      start: { x: 25, y: 0 },
      end: { x: 25, y: 100 },
      material: 'drywall'
    },
    {
      start: { x: 50, y: 0 },
      end: { x: 50, y: 100 },
      material: 'concrete'
    },
    {
      start: { x: 75, y: 0 },
      end: { x: 75, y: 100 },
      material: 'glass'
    }
  ];

  const rayStart = { x: 0, y: 50 };
  const rayEnd = { x: 100, y: 50 };

  const result = calculateWallAttenuation(rayStart, rayEnd, walls);

  console.log('Test: Ray through multiple walls');
  console.log(`  Ray: (${rayStart.x}, ${rayStart.y}) → (${rayEnd.x}, ${rayEnd.y})`);
  console.log(`  Walls crossed: ${result.intersectedWalls.length}`);
  console.log(`  Materials: ${walls.map(w => w.material).join(', ')}`);
  console.log(`  Expected attenuation: ${WALL_TYPES.drywall.attenuation_db + WALL_TYPES.concrete.attenuation_db + WALL_TYPES.glass.attenuation_db} dB`);
  console.log(`  Calculated attenuation: ${result.totalAttenuation} dB`);
  console.log(`  Match: ${result.totalAttenuation === 17 ? 'PASS' : 'FAIL'}\n`);

  // Detail breakdown
  result.intersectedWalls.forEach((wall, i) => {
    console.log(`  Wall ${i + 1}: ${wall.wall.material} - ${wall.attenuation} dB at (${wall.intersection.x.toFixed(1)}, ${wall.intersection.y.toFixed(1)})`);
  });
  console.log();
}

/**
 * Test Suite: Data Validation
 */
function testDataValidation() {
  console.log('=== Testing Data Validation ===\n');

  // Test 1: Valid access point
  const validAP = {
    x: 100,
    y: 200,
    pattern: 'omni',
    txPower: 20,
    gain: 4,
    frequency: 5000,
    beamwidth: 360,
    orientation: 0
  };

  const validation1 = validateAccessPointData(validAP);
  console.log('Test 1: Valid access point');
  console.log(`  Valid: ${validation1.valid}`);
  console.log(`  Errors: ${validation1.errors.length}`);
  console.log(`  Match: ${validation1.valid && validation1.errors.length === 0 ? 'PASS' : 'FAIL'}\n`);

  // Test 2: Invalid access point (out of range)
  const invalidAP = {
    x: 100,
    y: 200,
    pattern: 'omni',
    txPower: 35, // Out of range
    gain: 4,
    frequency: 5000,
    beamwidth: 360
  };

  const validation2 = validateAccessPointData(invalidAP);
  console.log('Test 2: Invalid access point (txPower out of range)');
  console.log(`  Valid: ${validation2.valid}`);
  console.log(`  Errors: ${validation2.errors.length}`);
  console.log(`  Error message: ${validation2.errors[0]}`);
  console.log(`  Match: ${!validation2.valid && validation2.errors.length > 0 ? 'PASS' : 'FAIL'}\n`);

  // Test 3: Invalid frequency
  const invalidAP2 = {
    x: 100,
    y: 200,
    pattern: 'omni',
    txPower: 20,
    gain: 4,
    frequency: 3000, // Invalid frequency
    beamwidth: 360
  };

  const validation3 = validateAccessPointData(invalidAP2);
  console.log('Test 3: Invalid frequency');
  console.log(`  Valid: ${validation3.valid}`);
  console.log(`  Error message: ${validation3.errors[0]}`);
  console.log(`  Match: ${!validation3.valid ? 'PASS' : 'FAIL'}\n`);
}

/**
 * Test Suite: Real-World Scenario
 */
function testRealWorldScenario() {
  console.log('=== Real-World Scenario Test ===\n');
  console.log('Scenario: Office building, 20m hallway, concrete wall at 10m\n');

  const ap = {
    x: 0,
    y: 0,
    txPower: 20,
    gain: 4,
    frequency: 5000,
    pattern: 'omni',
    beamwidth: 360,
    orientation: 0
  };

  const walls = [
    {
      start: { x: 100, y: -50 },
      end: { x: 100, y: 50 },
      material: 'concrete'
    }
  ];

  const calibration = {
    pixelsPerUnit: 10,
    scaleUnit: 'meters'
  };

  const testPoints = [
    { name: '5m (before wall)', x: 50, y: 0 },
    { name: '15m (after wall)', x: 150, y: 0 },
    { name: '20m (after wall)', x: 200, y: 0 }
  ];

  testPoints.forEach(point => {
    const pixelDistance = Math.sqrt(Math.pow(point.x - ap.x, 2) + Math.pow(point.y - ap.y, 2));
    const realDistance = pixelDistance / calibration.pixelsPerUnit;
    const fspl = calculateFSPL(realDistance, ap.frequency, calibration.scaleUnit);

    const wallData = calculateWallAttenuation(
      { x: ap.x, y: ap.y },
      { x: point.x, y: point.y },
      walls
    );

    const rssi = calculateRSSI(ap.txPower, ap.gain, fspl, wallData.totalAttenuation);

    console.log(`Point: ${point.name}`);
    console.log(`  Distance: ${realDistance.toFixed(1)} m`);
    console.log(`  FSPL: ${fspl.toFixed(2)} dB`);
    console.log(`  Wall loss: ${wallData.totalAttenuation} dB`);
    console.log(`  RSSI: ${rssi.toFixed(2)} dBm`);
    console.log(`  Signal quality: ${getSignalQuality(rssi)}`);
    console.log();
  });
}

/**
 * Helper function: Get signal quality description
 */
function getSignalQuality(rssi) {
  if (rssi >= -60) return 'Excellent';
  if (rssi >= -75) return 'Good';
  if (rssi >= -85) return 'Fair';
  return 'Poor';
}

/**
 * Run all tests
 */
function runAllTests() {
  console.log('\n');
  console.log('╔═══════════════════════════════════════════════════════════╗');
  console.log('║   RF Simulation Engine - Validation Test Suite           ║');
  console.log('║   Version 1.0.0                                           ║');
  console.log('╚═══════════════════════════════════════════════════════════╝');
  console.log('\n');

  testFSPLCalculations();
  testRSSICalculations();
  testWallIntersection();
  testWallAttenuation();
  testDataValidation();
  testRealWorldScenario();

  console.log('╔═══════════════════════════════════════════════════════════╗');
  console.log('║   All Tests Completed                                     ║');
  console.log('╚═══════════════════════════════════════════════════════════╝');
  console.log('\n');
}

// Run tests if executed directly
if (typeof window === 'undefined') {
  // Node.js
  runAllTests();
} else {
  // Browser - attach to window
  window.RFValidationTests = {
    testFSPLCalculations,
    testRSSICalculations,
    testWallIntersection,
    testWallAttenuation,
    testDataValidation,
    testRealWorldScenario,
    runAllTests
  };

  console.log('RF Validation Tests loaded. Run: RFValidationTests.runAllTests()');
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    testFSPLCalculations,
    testRSSICalculations,
    testWallIntersection,
    testWallAttenuation,
    testDataValidation,
    testRealWorldScenario,
    runAllTests
  };
}
