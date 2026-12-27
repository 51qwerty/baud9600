/* PoE Power Budget Calculator */
'use strict';

/**
 * PoE Power Budget Calculator
 * Calculates voltage delivery and power efficiency for PoE systems
 * accounting for cable resistance and IEEE 802.3 standard requirements
 */

// Reference Data Objects
const POE_STANDARDS = {
    '802.3af': {
        name: '802.3af (PoE)',
        maxPower: 15.4,
        sourceVoltage: 44,
        minDeviceVoltage: 37,
        pairs: 2
    },
    '802.3at': {
        name: '802.3at (PoE+)',
        maxPower: 30,
        sourceVoltage: 50,
        minDeviceVoltage: 42.5,
        pairs: 2
    },
    '802.3bt-type3': {
        name: '802.3bt Type 3 (PoE++)',
        maxPower: 60,
        sourceVoltage: 52,
        minDeviceVoltage: 42.5,
        pairs: 4
    },
    '802.3bt-type4': {
        name: '802.3bt Type 4 (PoE++)',
        maxPower: 90,
        sourceVoltage: 52,
        minDeviceVoltage: 41.1,
        pairs: 4
    }
};

const CABLE_RESISTANCE = {
    'cat5e-24awg': {
        ohms: 8.4,
        name: 'Cat5e (24 AWG)'
    },
    'cat6-23awg': {
        ohms: 6.7,
        name: 'Cat6 (23 AWG)'
    },
    'patch-26awg': {
        ohms: 14.0,
        name: 'Patch Cable (26 AWG)'
    }
};

// Unit conversion state
let isMeters = true;

/**
 * Calculate PoE power delivery using quadratic formula
 * Solves for operating point where V, I, and P are balanced
 *
 * @param {number} sourceVolts - PSE source voltage (V)
 * @param {number} deviceWatts - PD power consumption (W)
 * @param {number} lengthMeters - Cable length in meters
 * @param {number} ohmsPer100m - Cable resistance per 100m
 * @param {number} pairs - Number of wire pairs (2 or 4)
 * @returns {Object} Calculation results or error object
 */
function calculatePoE(sourceVolts, deviceWatts, lengthMeters, ohmsPer100m, pairs) {
    // Calculate total cable resistance
    // For 4-pair PoE, effective resistance is halved (parallel paths)
    let cableResistance = (ohmsPer100m * lengthMeters) / 100;

    if (pairs === 4) {
        cableResistance = cableResistance / 2;
    }

    // Quadratic formula derivation:
    // V_device = V_source - I * R_cable
    // P_device = V_device * I
    // Substituting: P = (V_source - I * R_cable) * I
    // Expanding: P = V_source * I - I² * R_cable
    // Rearranging: I² * R_cable - V_source * I + P = 0
    // Using quadratic formula: I = (V_source ± sqrt(V_source² - 4 * R_cable * P)) / (2 * R_cable)

    const discriminant = Math.pow(sourceVolts, 2) - (4 * cableResistance * deviceWatts);

    // Check if solution is possible
    if (discriminant < 0) {
        return {
            error: true,
            message: 'No valid solution: power demand exceeds what can be delivered through this cable. Try shorter cable, lower gauge wire, or 4-pair PoE.',
            discriminant
        };
    }

    // Calculate current (use minus solution for physical operating point)
    const current = (sourceVolts - Math.sqrt(discriminant)) / (2 * cableResistance);

    // Calculate voltage drop across cable
    const voltageDrop = current * cableResistance;

    // Calculate voltage at device
    const deviceVoltage = sourceVolts - voltageDrop;

    // Calculate power loss in cable
    const powerLoss = Math.pow(current, 2) * cableResistance;

    // Calculate efficiency
    const efficiency = ((deviceWatts / (deviceWatts + powerLoss)) * 100);

    return {
        error: false,
        current,
        voltageDrop,
        deviceVoltage,
        powerLoss,
        efficiency,
        cableResistance
    };
}

/**
 * Validate calculation results against IEEE standards
 *
 * @param {Object} result - Calculation results from calculatePoE
 * @param {Object} standard - PoE standard object
 * @param {number} lengthMeters - Cable length in meters
 * @returns {Object} Validation status and warnings
 */
function validateResults(result, standard, lengthMeters) {
    const warnings = [];
    let status = 'PASS';

    // Check minimum voltage requirement
    const voltageMargin = result.deviceVoltage - standard.minDeviceVoltage;

    if (result.deviceVoltage < standard.minDeviceVoltage) {
        status = 'FAIL';
        warnings.push({
            type: 'error',
            message: `Device voltage (${result.deviceVoltage.toFixed(2)}V) is below IEEE minimum (${standard.minDeviceVoltage}V). Device may fail to power on or operate unstably.`
        });
    } else if (voltageMargin < 2) {
        status = 'MARGINAL';
        warnings.push({
            type: 'warning',
            message: `Device voltage is only ${voltageMargin.toFixed(2)}V above minimum. Consider shorter cable or lower resistance wire for reliability.`
        });
    }

    // Check for excessive voltage drop
    const dropPercentage = (result.voltageDrop / standard.sourceVoltage) * 100;
    if (dropPercentage > 15) {
        warnings.push({
            type: 'warning',
            message: `High voltage drop (${dropPercentage.toFixed(1)}%). Consider using lower resistance cable or reducing length.`
        });
    }

    // Check efficiency
    if (result.efficiency < 85) {
        warnings.push({
            type: 'warning',
            message: `Low efficiency (${result.efficiency.toFixed(1)}%). ${result.powerLoss.toFixed(2)}W being wasted as heat in the cable.`
        });
    }

    // Cable bundle heating warning for high-power PoE
    if (standard.maxPower >= 60 && lengthMeters > 50) {
        warnings.push({
            type: 'info',
            message: 'PoE++ over 50m: Be aware of potential cable bundle heating. IEEE 802.3bt recommends derating for large bundles.'
        });
    }

    // High current warning
    if (result.current > 0.6) {
        warnings.push({
            type: 'info',
            message: `High current draw (${result.current.toFixed(3)}A). Ensure connectors and terminations are properly seated to avoid hot spots.`
        });
    }

    return {
        status,
        warnings
    };
}

/**
 * Update voltage health bar visualization
 *
 * @param {number} deviceVoltage - Voltage at device
 * @param {number} sourceVoltage - Source voltage
 * @param {number} minVoltage - Minimum required voltage
 */
function updateVoltageHealthBar(deviceVoltage, sourceVoltage, minVoltage) {
    const bar = document.getElementById('voltageHealthBar');
    const marker = document.getElementById('minVoltageMarker');

    // Calculate percentage of source voltage delivered
    const percentage = (deviceVoltage / sourceVoltage) * 100;

    // Set bar width and text
    bar.style.width = `${percentage}%`;
    bar.textContent = `${deviceVoltage.toFixed(2)}V (${percentage.toFixed(1)}%)`;

    // Color coding based on voltage margin
    if (deviceVoltage >= minVoltage + 2) {
        bar.style.background = 'linear-gradient(90deg, #4CAF50 0%, #45a049 100%)';
    } else if (deviceVoltage >= minVoltage) {
        bar.style.background = 'linear-gradient(90deg, #ff9800 0%, #f57c00 100%)';
    } else {
        bar.style.background = 'linear-gradient(90deg, #f44336 0%, #c62828 100%)';
    }

    // Position minimum voltage marker
    const markerPosition = (minVoltage / sourceVoltage) * 100;
    marker.style.left = `${markerPosition}%`;
}

/**
 * Main calculation function - orchestrates all calculations and UI updates
 */
function calculatePowerBudget() {
        // Get input values
        const poeStandardKey = document.getElementById('poeStandard').value;
        const cableTypeKey = document.getElementById('cableType').value;
        let lengthValue = parseFloat(document.getElementById('cableLength').value);
        const devicePowerInput = parseFloat(document.getElementById('devicePower').value);
        const customPowerEnabled = document.getElementById('customPower').checked;

        // Get reference data
        const standard = POE_STANDARDS[poeStandardKey];
        const cable = CABLE_RESISTANCE[cableTypeKey];

        // Input validation
        if (!(lengthValue > 0)) throw AutoCalc.error('Enter a cable length greater than 0.', 'cableLength');
        if (!(devicePowerInput > 0)) throw AutoCalc.error('Enter a device power greater than 0.', 'devicePower');

        const lengthMeters = isMeters ? lengthValue : lengthValue / 3.28084;

        // Determine device power (custom or standard max)
        const deviceWatts = customPowerEnabled ? devicePowerInput : standard.maxPower;

        // Validate power doesn't exceed standard
        if (deviceWatts > standard.maxPower) {
            throw AutoCalc.error(`Device power (${deviceWatts}W) exceeds the ${standard.name} maximum (${standard.maxPower}W). Select a higher power standard or reduce the device power.`, 'devicePower');
        }

        // Perform calculation
        const result = calculatePoE(
            standard.sourceVoltage,
            deviceWatts,
            lengthMeters,
            cable.ohms,
            standard.pairs
        );

        // Handle calculation errors
        if (result.error) {
            throw AutoCalc.error(result.message, 'cableLength');
        }

        // Validate results
        const validation = validateResults(result, standard, lengthMeters);

        // Update UI elements
        updateVoltageHealthBar(result.deviceVoltage, standard.sourceVoltage, standard.minDeviceVoltage);

        // Update status badge
        const statusBadge = document.getElementById('statusBadge');
        statusBadge.textContent = validation.status;
        statusBadge.className = `status-badge ${validation.status.toLowerCase()}`;

        // Update data fields
        document.getElementById('sourceVoltage').textContent = `${standard.sourceVoltage.toFixed(1)}V`;
        document.getElementById('deviceVoltage').textContent = `${result.deviceVoltage.toFixed(2)}V`;
        document.getElementById('voltageDrop').textContent = `${result.voltageDrop.toFixed(2)}V`;
        document.getElementById('currentDraw').textContent = `${result.current.toFixed(3)}A`;
        document.getElementById('powerLoss').textContent = `${result.powerLoss.toFixed(2)}W`;
        document.getElementById('efficiency').textContent = `${result.efficiency.toFixed(1)}%`;

        // Display warnings
        const warningSection = document.getElementById('warningSection');
        if (validation.warnings.length > 0) {
            warningSection.innerHTML = validation.warnings.map(warning =>
                `<div class="warning-message ${warning.type}">${warning.message}</div>`
            ).join('');
        } else {
            warningSection.innerHTML = '<div class="warning-message info">All parameters within acceptable ranges. System should operate normally.</div>';
        }

        // Generate summary text
        const lengthDisplay = isMeters ? `${lengthMeters.toFixed(1)}m` : `${(lengthMeters * 3.28084).toFixed(1)}ft`;
        const summary = `
PoE Power Budget Analysis:

Standard: ${standard.name}
Cable: ${cable.name} @ ${lengthDisplay}
Device Power: ${deviceWatts.toFixed(1)}W
Wire Pairs: ${standard.pairs}

Power Source (PSE):
  Source Voltage: ${standard.sourceVoltage}V

Cable Loss:
  Total Resistance: ${result.cableResistance.toFixed(3)}Ω ${standard.pairs === 4 ? '(4-pair halves resistance)' : ''}
  Current Draw: ${result.current.toFixed(3)}A
  Voltage Drop: ${result.voltageDrop.toFixed(2)}V
  Power Loss: ${result.powerLoss.toFixed(2)}W

Powered Device (PD):
  Device Voltage: ${result.deviceVoltage.toFixed(2)}V
  Min Required: ${standard.minDeviceVoltage}V
  Voltage Margin: ${(result.deviceVoltage - standard.minDeviceVoltage).toFixed(2)}V
  Efficiency: ${result.efficiency.toFixed(1)}%

Result: ${validation.status}
${validation.status !== 'PASS' ? '\nRecommendation: ' + validation.warnings[0].message : ''}
        `.trim();

        document.getElementById('summaryText').textContent = summary;

        // Show results section
        document.getElementById('results').style.display = 'block';


}

// The unit is kept in a hidden field so that shared links restore it.
const lengthUnit = document.createElement('input');
lengthUnit.type = 'hidden';
lengthUnit.id = 'lengthUnit';
lengthUnit.value = 'm';
document.getElementById('cableLength').insertAdjacentElement('beforebegin', lengthUnit);

function applyUnit() {
    isMeters = lengthUnit.value !== 'ft';
    document.getElementById('unitToggle').textContent = isMeters ? 'm' : 'ft';
}

/**
 * Switch between meters and feet, converting the current length
 */
function toggleUnits() {
    const lengthInput = document.getElementById('cableLength');
    const value = parseFloat(lengthInput.value);
    if (isNaN(value)) return;
    lengthInput.value = (isMeters ? value * 3.28084 : value / 3.28084).toFixed(1);
    lengthUnit.value = isMeters ? 'ft' : 'm';
    applyUnit();
    lengthUnit.dispatchEvent(new Event('input'));
}

/**
 * Without custom power, the device field follows the selected standard
 */
function syncDevicePower() {
    const custom = document.getElementById('customPower').checked;
    const field = document.getElementById('devicePower');
    field.disabled = !custom;
    if (!custom) field.value = POE_STANDARDS[document.getElementById('poeStandard').value].maxPower;
}

document.getElementById('customPower').addEventListener('change', syncDevicePower);
document.getElementById('poeStandard').addEventListener('change', syncDevicePower);
syncDevicePower();

AutoCalc.bind({
    fields: ['poeStandard', 'cableType', 'cableLength', 'lengthUnit', 'devicePower', 'customPower'],
    results: ['results'],
    onRestore: function () { applyUnit(); syncDevicePower(); },
    run: calculatePowerBudget
});
