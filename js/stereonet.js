/**
 * ═══════════════════════════════════════════════════════════════════════════
 * STEREONET.JS - Stereographic Projection Engine
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Research-Grade Computational Mineralogy Visualization Engine
 * 32 Point Groups Crystallography Visualizer
 * 
 * Handles:
 * - Equal-area (Schmidt) stereographic projection
 * - Lower hemisphere projection (geoscience convention)
 * - Great circle plotting for planes
 * - Pole plotting for directions
 */

import { COLORS, CRYSTAL_SYSTEMS } from './constants.js';
import { projectOrbitToStereonet, normalize, magnitude } from './symmetry_engine.js';

// ═══════════════════════════════════════════════════════════════════════════
// STEREONET CLASS
// ═══════════════════════════════════════════════════════════════════════════

export class Stereonet {
    constructor(canvasElement, options = {}) {
        this.canvas = canvasElement;
        this.ctx = canvasElement.getContext('2d');

        // Configuration
        this.options = {
            radius: Math.min(canvasElement.width, canvasElement.height) / 2 - 40,
            centerX: canvasElement.width / 2,
            centerY: canvasElement.height / 2,
            backgroundColor: '#1c1c1e',
            primitiveColor: '#3a3a3c',
            gridColor: '#2c2c2e',
            pointColor: '#007aff',
            upperHemisphereColor: '#ff9500',
            labelColor: '#ffffff',
            showGrid: true,
            gridSpacing: 10, // degrees
            projectionType: 'schmidt', // 'schmidt' (equal-area) or 'wulff' (equal-angle)
            ...options,
        };

        this.projectedPoints = [];
    }

    /**
     * Set projection type
     * @param {'schmidt' | 'wulff'} type - Projection type
     */
    setProjectionType(type) {
        this.options.projectionType = type;
    }

    /**
     * Get current projection type
     */
    getProjectionType() {
        return this.options.projectionType;
    }

    /**
     * Clear and redraw the stereonet
     */
    clear() {
        const { ctx, canvas, options } = this;

        // Clear canvas
        ctx.fillStyle = options.backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw primitive circle
        this.drawPrimitive();

        // Draw grid if enabled
        if (options.showGrid) {
            this.drawGrid();
        }

        // Draw cardinal directions
        this.drawCardinalDirections();
    }

    /**
     * Draw the primitive circle (net boundary)
     */
    drawPrimitive() {
        const { ctx, options } = this;

        ctx.beginPath();
        ctx.arc(options.centerX, options.centerY, options.radius, 0, 2 * Math.PI);
        ctx.strokeStyle = options.primitiveColor;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Center point
        ctx.beginPath();
        ctx.arc(options.centerX, options.centerY, 3, 0, 2 * Math.PI);
        ctx.fillStyle = options.primitiveColor;
        ctx.fill();
    }

    /**
     * Draw grid lines (small circles and great circles)
     */
    drawGrid() {
        const { ctx, options } = this;

        ctx.strokeStyle = options.gridColor;
        ctx.lineWidth = 0.5;

        // Draw concentric circles (equal-area spaced)
        for (let angle = options.gridSpacing; angle < 90; angle += options.gridSpacing) {
            // For equal-area projection, radius = sqrt(2) * sin(angle/2)
            const r = options.radius * Math.sqrt(2) * Math.sin((angle * Math.PI / 180) / 2);

            ctx.beginPath();
            ctx.arc(options.centerX, options.centerY, r, 0, 2 * Math.PI);
            ctx.stroke();
        }

        // Draw radial lines
        for (let angle = 0; angle < 180; angle += options.gridSpacing) {
            const rad = angle * Math.PI / 180;
            ctx.beginPath();
            ctx.moveTo(
                options.centerX + options.radius * Math.cos(rad),
                options.centerY + options.radius * Math.sin(rad)
            );
            ctx.lineTo(
                options.centerX - options.radius * Math.cos(rad),
                options.centerY - options.radius * Math.sin(rad)
            );
            ctx.stroke();
        }
    }

    /**
     * Draw cardinal direction labels
     */
    drawCardinalDirections() {
        const { ctx, options } = this;

        ctx.fillStyle = options.labelColor;
        ctx.font = '14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Using crystallographic conventions: a, b, c
        // a = X (East), b = Y (North), c = Z (center/pole)

        const offset = options.radius + 20;

        // East (+a)
        ctx.fillText('+a', options.centerX + offset, options.centerY);
        // West (-a)
        ctx.fillText('-a', options.centerX - offset, options.centerY);
        // North (+b)
        ctx.fillText('+b', options.centerX, options.centerY - offset);
        // South (-b)
        ctx.fillText('-b', options.centerX, options.centerY + offset);

        // Center label
        ctx.fillStyle = '#8e8e93';
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText('c', options.centerX + 15, options.centerY - 15);
    }

    /**
     * Project a 3D point to stereonet coordinates
     * Supports Schmidt (equal-area) and Wulff (equal-angle) projections
     * @param {number[]} point - 3D point [x, y, z]
     * @returns {Object} Projected coordinates
     */
    projectPoint(point) {
        const { options } = this;

        // Normalize to unit sphere
        const [x, y, z] = normalize(point);

        // Handle poles
        if (Math.abs(z - 1) < 1e-10) {
            // +Z pole (upper hemisphere center)
            return {
                screenX: options.centerX,
                screenY: options.centerY,
                hemisphere: 'upper',
                atPole: true,
            };
        }
        if (Math.abs(z + 1) < 1e-10) {
            // -Z pole (lower hemisphere center)
            return {
                screenX: options.centerX,
                screenY: options.centerY,
                hemisphere: 'lower',
                atPole: true,
            };
        }

        // Determine hemisphere
        const isUpperHemisphere = z >= 0;

        // For lower hemisphere projection:
        // - Points in lower hemisphere project directly
        // - Points in upper hemisphere project their antipode

        let projX, projY;
        const isWulff = options.projectionType === 'wulff';

        if (isUpperHemisphere) {
            // Project antipode for upper hemisphere points
            // Antipode: (-x, -y, -z)
            if (isWulff) {
                // Wulff (equal-angle/stereographic): r = tan(θ/2)
                // For z > 0, we project the antipode
                const theta = Math.acos(-(-z)); // angle from -Z for antipode
                const factor = Math.tan(theta / 2);
                projX = -x * factor / Math.sqrt(x * x + y * y + 1e-10);
                projY = -y * factor / Math.sqrt(x * x + y * y + 1e-10);
            } else {
                // Schmidt (equal-area): r = sqrt(2/(1+cos(θ)))
                const factor = Math.sqrt(2 / (1 + z));
                projX = -x * factor;
                projY = -y * factor;
            }
        } else {
            // Direct projection for lower hemisphere
            if (isWulff) {
                // Wulff (equal-angle/stereographic): r = tan(θ/2)
                const theta = Math.acos(-z); // angle from -Z pole
                const rho = Math.sqrt(x * x + y * y);
                if (rho > 1e-10) {
                    const factor = Math.tan(theta / 2);
                    projX = (x / rho) * factor;
                    projY = (y / rho) * factor;
                } else {
                    projX = 0;
                    projY = 0;
                }
            } else {
                // Schmidt (equal-area): r = sqrt(2/(1-cos(θ)))
                const factor = Math.sqrt(2 / (1 - z));
                projX = x * factor;
                projY = y * factor;
            }
        }

        // Convert to screen coordinates
        // Note: Y is inverted in screen coordinates
        const scaleFactor = isWulff ? 1 : 1 / Math.sqrt(2);
        const screenX = options.centerX + projX * options.radius * scaleFactor;
        const screenY = options.centerY - projY * options.radius * scaleFactor;

        return {
            screenX,
            screenY,
            hemisphere: isUpperHemisphere ? 'upper' : 'lower',
            atPole: false,
            original: point,
        };
    }

    /**
     * Plot orbit points on the stereonet
     * @param {number[][]} orbitPoints - Array of 3D points
     * @param {Object} options - Plotting options
     */
    plotOrbitPoints(orbitPoints, plotOptions = {}) {
        const opts = {
            pointSize: 6,
            lowerColor: this.options.pointColor,
            upperColor: this.options.upperHemisphereColor,
            showLabels: false,
            ...plotOptions,
        };

        this.projectedPoints = [];

        for (let i = 0; i < orbitPoints.length; i++) {
            const point = orbitPoints[i];
            const projected = this.projectPoint(point);
            projected.index = i;
            this.projectedPoints.push(projected);

            this.drawPoint(
                projected.screenX,
                projected.screenY,
                opts.pointSize,
                projected.hemisphere === 'upper' ? opts.upperColor : opts.lowerColor,
                projected.hemisphere === 'upper' // hollow for upper hemisphere
            );

            if (opts.showLabels) {
                this.drawPointLabel(projected.screenX, projected.screenY, i + 1);
            }
        }

        return this.projectedPoints;
    }

    /**
     * Draw a point on the stereonet
     */
    drawPoint(x, y, size, color, hollow = false) {
        const { ctx } = this;

        ctx.beginPath();
        ctx.arc(x, y, size, 0, 2 * Math.PI);

        if (hollow) {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.stroke();
        } else {
            ctx.fillStyle = color;
            ctx.fill();
        }
    }

    /**
     * Draw point label
     */
    drawPointLabel(x, y, label) {
        const { ctx } = this;

        ctx.fillStyle = this.options.labelColor;
        ctx.font = '10px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(String(label), x + 8, y + 2);
    }

    /**
     * Plot a great circle (for a plane with given normal)
     * @param {number[]} normal - Normal vector to the plane
     * @param {string} color - Line color
     */
    plotGreatCircle(normal, color = '#ffffff', lineWidth = 1) {
        const { ctx, options } = this;
        const [nx, ny, nz] = normalize(normal);

        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;

        // Generate points along the great circle
        const numPoints = 100;
        let started = false;

        for (let i = 0; i <= numPoints; i++) {
            const t = (i / numPoints) * 2 * Math.PI;

            // Find two orthogonal vectors to the normal
            let u, v;
            if (Math.abs(nz) < 0.9) {
                u = normalize([ny, -nx, 0]);
            } else {
                u = normalize([0, nz, -ny]);
            }
            v = [
                ny * u[2] - nz * u[1],
                nz * u[0] - nx * u[2],
                nx * u[1] - ny * u[0]
            ];

            // Point on great circle
            const x = Math.cos(t) * u[0] + Math.sin(t) * v[0];
            const y = Math.cos(t) * u[1] + Math.sin(t) * v[1];
            const z = Math.cos(t) * u[2] + Math.sin(t) * v[2];

            // Only plot lower hemisphere
            if (z > 0) continue;

            const projected = this.projectPoint([x, y, z]);

            if (!started) {
                ctx.moveTo(projected.screenX, projected.screenY);
                started = true;
            } else {
                ctx.lineTo(projected.screenX, projected.screenY);
            }
        }

        ctx.stroke();
    }

    /**
     * Plot input vector (pole) with special marker
     */
    plotInputVector(point) {
        const projected = this.projectPoint(point);

        const { ctx } = this;
        const size = 8;

        // Draw star shape
        ctx.fillStyle = '#ff3b30';
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * 4 * Math.PI / 5) - Math.PI / 2;
            const x = projected.screenX + size * Math.cos(angle);
            const y = projected.screenY + size * Math.sin(angle);
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.closePath();
        ctx.fill();

        return projected;
    }

    /**
     * Add legend for hemisphere markers
     */
    drawLegend() {
        const { ctx, canvas, options } = this;

        const legendX = 20;
        const legendY = canvas.height - 60;

        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';

        // Lower hemisphere - filled
        ctx.beginPath();
        ctx.arc(legendX, legendY, 5, 0, 2 * Math.PI);
        ctx.fillStyle = options.pointColor;
        ctx.fill();
        ctx.fillStyle = options.labelColor;
        ctx.fillText('Lower hemisphere', legendX + 15, legendY);

        // Upper hemisphere - hollow
        ctx.beginPath();
        ctx.arc(legendX, legendY + 20, 5, 0, 2 * Math.PI);
        ctx.strokeStyle = options.upperHemisphereColor;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = options.labelColor;
        ctx.fillText('Upper hemisphere', legendX + 15, legendY + 20);
    }

    /**
     * Add title and info
     */
    drawTitle(pointGroup, orbitSize) {
        const { ctx, canvas } = this;

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(`Stereographic Projection: ${pointGroup}`, canvas.width / 2, 15);

        ctx.font = '12px Inter, sans-serif';
        ctx.fillStyle = '#8e8e93';
        ctx.fillText(`${orbitSize} points | Lower hemisphere | Equal-area`, canvas.width / 2, 35);
    }

    /**
     * Full visualization of orbit on stereonet
     */
    visualize(orbitResult) {
        // Clear and draw base
        this.clear();

        if (!orbitResult || !orbitResult.points) return;

        // Draw title
        this.drawTitle(orbitResult.pointGroup, orbitResult.orbitSize);

        // Plot input vector
        this.plotInputVector(orbitResult.inputVector);

        // Plot orbit points
        this.plotOrbitPoints(orbitResult.points, { showLabels: orbitResult.points.length <= 12 });

        // Draw legend
        this.drawLegend();

        return this.projectedPoints;
    }

    /**
     * Export stereonet as image
     */
    exportImage() {
        return this.canvas.toDataURL('image/png');
    }

    /**
     * Resize handler
     */
    resize(width, height) {
        this.canvas.width = width;
        this.canvas.height = height;
        this.options.radius = Math.min(width, height) / 2 - 40;
        this.options.centerX = width / 2;
        this.options.centerY = height / 2;
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Create a stereonet in a container element
 */
export function createStereonet(container, options = {}) {
    // Create canvas
    const canvas = document.createElement('canvas');
    canvas.width = container.clientWidth || 400;
    canvas.height = container.clientHeight || 400;
    canvas.style.display = 'block';
    container.appendChild(canvas);

    return new Stereonet(canvas, options);
}
