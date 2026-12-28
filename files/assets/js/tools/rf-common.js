/* Radio formulas shared by the Wireless calculators */
'use strict';

const RF = {
    LIGHT_SPEED: 299792458,
    HZ: { ghz: 1e9, mhz: 1e6, khz: 1e3, hz: 1 },
    METERS_PER_FOOT: 0.3048,
    METERS_PER_MILE: 1609.344,

    /** Free space path loss in dB, between isotropic antennas. */
    pathLoss: (meters, hz) => 20 * Math.log10(4 * Math.PI * meters * hz / RF.LIGHT_SPEED),

    /** Radius in meters of the first Fresnel zone at the middle of the link. */
    fresnelRadius: (meters, hz) => Math.sqrt(RF.LIGHT_SPEED / hz * meters) / 2,

    dbmToMilliwatts: dbm => Math.pow(10, dbm / 10),
    milliwattsToDbm: mw => 10 * Math.log10(mw),

    /** Round to `digits` significant digits; plain notation unless the number is extreme. */
    format: (n, digits) => {
        const size = Math.abs(n);
        return size !== 0 && (size < 1e-6 || size >= 1e15)
            ? n.toExponential(digits - 1).replace('e+', 'e')
            : n.toLocaleString('en-US', { maximumSignificantDigits: digits });
    },

    lengthText: meters => RF.format(meters / RF.METERS_PER_FOOT, 3) + ' ft (' + RF.format(meters, 3) + ' m)',

    /** Path loss for a pair of fields; the formula does not hold right next to the antenna. */
    checkedPathLoss: (meters, hz, distanceFieldId) => {
        const loss = RF.pathLoss(meters, hz);
        if (loss < 0) throw AutoCalc.error('This distance is too short for this frequency. The formula only holds away from the antenna.', distanceFieldId);
        return loss;
    }
};

if (typeof document === 'undefined') module.exports = RF;
