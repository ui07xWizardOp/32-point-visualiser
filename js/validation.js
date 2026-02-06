/**
 * ═══════════════════════════════════════════════════════════════════════════
 * VALIDATION.JS - Automated Validation Engine
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Logic to verify all 32 point groups against mathematical invariants.
 */

import { POINT_GROUPS } from './oracle_data.js';
import { generateOrbit } from './symmetry_engine.js';
import { GENERAL_VECTOR } from './constants.js';

/**
 * Validate all 32 point groups
 * @returns {Object} Validation report
 */
export function validateAllPointGroups() {
    const results = {
        timestamp: new Date().toISOString(),
        total: 32,
        passed: 0,
        failed: 0,
        details: [],
        summary: ''
    };

    const symbols = Object.keys(POINT_GROUPS);

    for (const symbol of symbols) {
        try {
            const orbitResult = generateOrbit(symbol, GENERAL_VECTOR);

            const passed = orbitResult.success;
            if (passed) {
                results.passed++;
            } else {
                results.failed++;
            }

            results.details.push({
                symbol: symbol,
                passed: passed,
                orbitSize: orbitResult.orbitSize,
                expectedSize: orbitResult.expectedSize,
                centroidDrift: orbitResult.centroidDrift,
                errors: orbitResult.validation?.errors || []
            });

        } catch (error) {
            results.failed++;
            results.details.push({
                symbol: symbol,
                passed: false,
                error: error.message
            });
        }
    }

    results.summary = `Validated ${results.total} groups. ${results.passed} Passed, ${results.failed} Failed.`;

    return results;
}
