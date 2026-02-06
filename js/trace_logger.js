/**
 * ═══════════════════════════════════════════════════════════════════════════
 * TRACE_LOGGER.JS - Traceability & Logging Engine
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Research-Grade Computational Mineralogy Visualization Engine
 * 32 Point Groups Crystallography Visualizer
 * 
 * Handles:
 * - JSON log generation for reproducibility
 * - Text overlay for visualization traceability
 * - Validation report generation
 * - Version tracking
 */

import {
    GENERAL_VECTOR,
    RANDOM_SEED,
    DEDUP_TOL,
    CENTROID_TOL,
    GEOM_TOL,
    APP_INFO,
} from './constants.js';

// ═══════════════════════════════════════════════════════════════════════════
// TRACE LOGGER CLASS
// ═══════════════════════════════════════════════════════════════════════════

export class TraceLogger {
    constructor() {
        this.logs = [];
        this.currentSession = {
            id: this.generateSessionId(),
            startTime: new Date().toISOString(),
            runs: [],
        };
    }

    /**
     * Generate unique session ID
     */
    generateSessionId() {
        return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Log an orbit generation run
     * @param {Object} orbitResult - Result from generateOrbit()
     * @returns {Object} Log entry
     */
    logOrbitRun(orbitResult) {
        const logEntry = {
            timestamp: new Date().toISOString(),
            runId: `run_${Date.now()}`,

            // Input parameters
            input: {
                pointGroup: orbitResult.pointGroup,
                inputVector: [...orbitResult.inputVector],
            },

            // Results
            output: {
                orbitSize: orbitResult.orbitSize,
                expectedSize: orbitResult.expectedSize,
                centroid: orbitResult.centroid,
                centroidDrift: orbitResult.centroidDrift,
            },

            // Validation
            validation: {
                success: orbitResult.success,
                multiplicityCheck: orbitResult.validation?.multiplicityCheck,
                centroidCheck: orbitResult.validation?.centroidCheck,
                closureCheck: orbitResult.validation?.closureCheck,
                errors: orbitResult.validation?.errors || [],
            },

            // Configuration
            config: {
                tolerances: {
                    DEDUP_TOL,
                    CENTROID_TOL,
                    GEOM_TOL,
                },
                generalVector: [...GENERAL_VECTOR],
                randomSeed: RANDOM_SEED,
            },

            // Environment
            environment: {
                appName: APP_INFO.NAME,
                appVersion: APP_INFO.VERSION,
                userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
                platform: typeof navigator !== 'undefined' ? navigator.platform : 'unknown',
            },
        };

        this.logs.push(logEntry);
        this.currentSession.runs.push(logEntry);

        return logEntry;
    }

    /**
     * Generate text overlay content for visualization
     * @param {Object} orbitResult - Result from generateOrbit()
     * @returns {string} Formatted text for overlay
     */
    generateOverlayText(orbitResult) {
        if (!orbitResult) return '';

        const lines = [
            `Point Group: ${orbitResult.pointGroup}`,
            `Crystal System: ${orbitResult.groupData?.crystalSystem || 'N/A'}`,
            `Order (|G|): ${orbitResult.expectedSize}`,
            `Orbit Size: ${orbitResult.orbitSize}`,
            `Centroid Drift: ${orbitResult.centroidDrift?.toExponential(2) || 'N/A'}`,
            '',
            `Status: ${orbitResult.success ? '✓ VALID' : '✗ INVALID'}`,
        ];

        return lines.join('\n');
    }

    /**
     * Generate detailed validation report
     * @param {Object} orbitResult - Result from generateOrbit()
     * @returns {string} Formatted validation report
     */
    generateValidationReport(orbitResult) {
        const timestamp = new Date().toISOString();

        let report = `
═══════════════════════════════════════════════════════════════════════════
                        VALIDATION REPORT
═══════════════════════════════════════════════════════════════════════════
Timestamp: ${timestamp}
Point Group: ${orbitResult.pointGroup}
Crystal System: ${orbitResult.groupData?.crystalSystem || 'N/A'}

───────────────────────────────────────────────────────────────────────────
                        INVARIANT TESTS
───────────────────────────────────────────────────────────────────────────
`;

        const v = orbitResult.validation;

        // Multiplicity check
        const multStatus = v.multiplicityCheck?.passed ? '[PASS]' : '[FAIL]';
        report += `${multStatus} Orbit Multiplicity: ${orbitResult.orbitSize}/${orbitResult.expectedSize} points\n`;
        report += `       ${v.multiplicityCheck?.message || ''}\n\n`;

        // Centroid check
        const centStatus = v.centroidCheck?.passed ? '[PASS]' : '[FAIL]';
        report += `${centStatus} Centroid Stability: drift = ${orbitResult.centroidDrift?.toExponential(2)}\n`;
        report += `       ${v.centroidCheck?.message || ''}\n\n`;

        // Closure check
        const closStatus = v.closureCheck?.passed ? '[PASS]' : '[FAIL]';
        report += `${closStatus} Group Closure: ${v.closureCheck?.message || ''}\n\n`;

        report += `
───────────────────────────────────────────────────────────────────────────
                        CONFIGURATION
───────────────────────────────────────────────────────────────────────────
General Vector: [${GENERAL_VECTOR.join(', ')}]
Random Seed: ${RANDOM_SEED}
DEDUP_TOL: ${DEDUP_TOL}
CENTROID_TOL: ${CENTROID_TOL}
GEOM_TOL: ${GEOM_TOL}

───────────────────────────────────────────────────────────────────────────
                        SUMMARY
───────────────────────────────────────────────────────────────────────────
`;

        if (orbitResult.success) {
            report += `✓ ALL TESTS PASSED\n`;
            report += `  Max Centroid Drift Observed: ${orbitResult.centroidDrift?.toExponential(2)}\n`;
        } else {
            report += `✗ VALIDATION FAILED\n`;
            report += `  Errors:\n`;
            for (const error of v.errors || []) {
                report += `  - ${error}\n`;
            }
        }

        report += `
═══════════════════════════════════════════════════════════════════════════
`;

        return report;
    }

    /**
     * Export all logs as JSON
     * @returns {string} JSON string of all logs
     */
    exportLogsAsJSON() {
        return JSON.stringify({
            session: this.currentSession,
            logs: this.logs,
            exportedAt: new Date().toISOString(),
        }, null, 2);
    }

    /**
     * Download logs as JSON file
     */
    downloadLogs() {
        const json = this.exportLogsAsJSON();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `crystallography_log_${this.currentSession.id}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    /**
     * Download validation report as text file
     * @param {Object} orbitResult - Result from generateOrbit()
     */
    downloadValidationReport(orbitResult) {
        const report = this.generateValidationReport(orbitResult);
        const blob = new Blob([report], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `validation_report_${orbitResult.pointGroup}_${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    /**
     * Get summary statistics for current session
     */
    getSessionSummary() {
        const runs = this.currentSession.runs;
        const successful = runs.filter(r => r.validation.success).length;
        const failed = runs.length - successful;

        return {
            sessionId: this.currentSession.id,
            startTime: this.currentSession.startTime,
            totalRuns: runs.length,
            successful,
            failed,
            pointGroupsVisualized: [...new Set(runs.map(r => r.input.pointGroup))],
        };
    }

    /**
     * Clear all logs
     */
    clearLogs() {
        this.logs = [];
        this.currentSession = {
            id: this.generateSessionId(),
            startTime: new Date().toISOString(),
            runs: [],
        };
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// OVERLAY RENDERER
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Render traceability overlay on a container
 * @param {HTMLElement} container - Container element
 * @param {Object} orbitResult - Orbit result data
 * @returns {HTMLElement} Overlay element
 */
export function renderOverlay(container, orbitResult) {
    // Remove existing overlay
    const existing = container.querySelector('.trace-overlay');
    if (existing) {
        existing.remove();
    }

    if (!orbitResult) return null;

    const overlay = document.createElement('div');
    overlay.className = 'trace-overlay';
    overlay.style.cssText = `
        position: absolute;
        bottom: 10px;
        left: 10px;
        background: rgba(0, 0, 0, 0.7);
        color: #ffffff;
        padding: 12px 16px;
        border-radius: 8px;
        font-family: 'SF Mono', 'Fira Code', monospace;
        font-size: 12px;
        line-height: 1.6;
        backdrop-filter: blur(10px);
        z-index: 100;
        min-width: 200px;
    `;

    const status = orbitResult.success
        ? '<span style="color: #34c759;">✓ VALID</span>'
        : '<span style="color: #ff3b30;">✗ INVALID</span>';

    overlay.innerHTML = `
        <div style="margin-bottom: 8px; font-weight: 600; color: #007aff;">
            ${orbitResult.pointGroup}
        </div>
        <table style="border-collapse: collapse;">
            <tr>
                <td style="padding-right: 12px; color: #8e8e93;">System:</td>
                <td>${orbitResult.groupData?.crystalSystem || 'N/A'}</td>
            </tr>
            <tr>
                <td style="padding-right: 12px; color: #8e8e93;">Order:</td>
                <td>${orbitResult.expectedSize}</td>
            </tr>
            <tr>
                <td style="padding-right: 12px; color: #8e8e93;">Orbit:</td>
                <td>${orbitResult.orbitSize} points</td>
            </tr>
            <tr>
                <td style="padding-right: 12px; color: #8e8e93;">Drift:</td>
                <td>${orbitResult.centroidDrift?.toExponential(2) || 'N/A'}</td>
            </tr>
            <tr>
                <td style="padding-right: 12px; color: #8e8e93;">Status:</td>
                <td>${status}</td>
            </tr>
        </table>
    `;

    container.style.position = 'relative';
    container.appendChild(overlay);

    return overlay;
}

// ═══════════════════════════════════════════════════════════════════════════
// SINGLETON LOGGER INSTANCE
// ═══════════════════════════════════════════════════════════════════════════

export const logger = new TraceLogger();
