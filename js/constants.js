/**
 * ═══════════════════════════════════════════════════════════════════════════
 * CONSTANTS.JS - Immutable Physical Laws & Conventions
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Research-Grade Computational Mineralogy Visualization Engine
 * 32 Point Groups Crystallography Visualizer
 * 
 * These constants are NON-NEGOTIABLE and must be used consistently
 * across all modules for reproducibility.
 */

// ═══════════════════════════════════════════════════════════════════════════
// 1. DETERMINISTIC SIMULATION CONSTANTS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * General Position Vector
 * Chosen to avoid coincidences with symmetry planes or axes,
 * ensuring a true "General Position" test.
 * 
 * Properties:
 * - No component is zero (not on coordinate planes)
 * - Components are not equal (not on diagonal planes)
 * - Irrational-like values prevent accidental alignment
 * 
 * THIS VECTOR MUST NEVER BE MODIFIED DURING RUNTIME.
 */
export const GENERAL_VECTOR = Object.freeze([1.173, 2.317, 3.731]);

/**
 * Random Seed for Reproducibility
 * All stochastic processes must use this seed.
 */
export const RANDOM_SEED = 42;

// ═══════════════════════════════════════════════════════════════════════════
// 2. NUMERICAL TOLERANCE PROTOCOLS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Tolerance for treating two points as identical during orbit deduplication.
 * Used in point comparison and uniqueness checks.
 */
export const DEDUP_TOL = 1e-5;

/**
 * Tolerance for checking orbit center (centroid) invariance at origin.
 * Stricter than DEDUP_TOL for precision validation.
 */
export const CENTROID_TOL = 1e-7;

/**
 * Tolerance for mesh operations, intersection checks, and geometric comparisons.
 */
export const GEOM_TOL = 1e-4;

/**
 * Tolerance for angular comparisons (in radians).
 */
export const ANGLE_TOL = 1e-6;

/**
 * Tolerance for matrix orthogonality and determinant checks.
 */
export const MATRIX_TOL = 1e-10;

// ═══════════════════════════════════════════════════════════════════════════
// 3. GEOMETRY CONFIGURATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Mirror plane size multiplier relative to orbit bounding box diagonal.
 */
export const MIRROR_PLANE_SCALE = 1.5;

/**
 * Rotation axis length multiplier relative to bounding box diagonal.
 */
export const AXIS_LENGTH_SCALE = 1.2;

/**
 * Orbit point sphere radius multiplier.
 */
export const POINT_RADIUS_SCALE = 0.05;

// ═══════════════════════════════════════════════════════════════════════════
// 4. VISUALIZATION COLOR PALETTE
// ═══════════════════════════════════════════════════════════════════════════

export const COLORS = Object.freeze({
    // Primary elements
    INPUT_VECTOR: 0xff3b30,      // Red - Input/General vector
    ORBIT_POINTS: 0x007aff,      // Blue - Generated orbit points

    // Symmetry elements - BRIGHT COLORS for visibility on dark background
    ROTATION_AXIS: 0x00ff88,     // Bright green - Rotation axes
    ROTOINVERSION_AXIS: 0xff00ff, // Magenta - Rotoinversion axes
    MIRROR_PLANE: 0x66ccff,      // Light blue - Mirror planes
    INVERSION_CENTER: 0xffcc00,  // Yellow - Inversion center

    // Reference elements
    BOUNDING_BOX: 0x3a3a3c,      // Dark gray - Bounding box
    AXIS_X: 0xff3b30,            // Red - X/a axis
    AXIS_Y: 0x34c759,            // Green - Y/b axis
    AXIS_Z: 0x007aff,            // Blue - Z/c axis
    ORIGIN: 0xffffff,            // White - Origin marker

    // UI Colors
    BACKGROUND: 0x1c1c1e,        // Dark background
    GRID: 0x2c2c2e,              // Subtle grid
});

/**
 * Opacity values for transparent elements
 */
export const OPACITY = Object.freeze({
    MIRROR_PLANE: 0.2,
    BOUNDING_BOX: 0.5,
    GRID: 0.3,
});

// ═══════════════════════════════════════════════════════════════════════════
// 5. CRYSTAL SYSTEM DEFINITIONS
// ═══════════════════════════════════════════════════════════════════════════

export const CRYSTAL_SYSTEMS = Object.freeze({
    TRICLINIC: {
        name: 'Triclinic',
        color: '#ff6b6b',
        description: 'No symmetry constraints (a ≠ b ≠ c, α ≠ β ≠ γ ≠ 90°)',
    },
    MONOCLINIC: {
        name: 'Monoclinic',
        color: '#ffa94d',
        description: 'One 2-fold axis or mirror (a ≠ b ≠ c, α = γ = 90°, β ≠ 90°)',
    },
    ORTHORHOMBIC: {
        name: 'Orthorhombic',
        color: '#ffd43b',
        description: 'Three mutually perpendicular 2-fold axes or mirrors (a ≠ b ≠ c, α = β = γ = 90°)',
    },
    TETRAGONAL: {
        name: 'Tetragonal',
        color: '#69db7c',
        description: 'One 4-fold axis (a = b ≠ c, α = β = γ = 90°)',
    },
    TRIGONAL: {
        name: 'Trigonal',
        color: '#4dabf7',
        description: 'One 3-fold axis (a = b = c, α = β = γ ≠ 90° or hexagonal axes)',
    },
    HEXAGONAL: {
        name: 'Hexagonal',
        color: '#9775fa',
        description: 'One 6-fold axis (a = b ≠ c, α = β = 90°, γ = 120°)',
    },
    CUBIC: {
        name: 'Cubic',
        color: '#f783ac',
        description: 'Four 3-fold axes along body diagonals (a = b = c, α = β = γ = 90°)',
    },
});

// ═══════════════════════════════════════════════════════════════════════════
// 6. CAMERA CONFIGURATION (DETERMINISTIC)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Fixed camera position for reproducible visualizations.
 * Auto-camera is FORBIDDEN.
 */
export const CAMERA = Object.freeze({
    POSITION: [8, 8, 8],        // Fixed isometric-like view
    FOCAL_POINT: [0, 0, 0],     // Looking at origin
    UP_VECTOR: [0, 0, 1],       // Z-axis up
    FOV: 45,                    // Field of view in degrees
    NEAR: 0.1,                  // Near clipping plane
    FAR: 1000,                  // Far clipping plane
});

// ═══════════════════════════════════════════════════════════════════════════
// 7. SYMMETRY ELEMENT STYLING
// ═══════════════════════════════════════════════════════════════════════════

export const SYMMETRY_STYLES = Object.freeze({
    AXIS_THICKNESS: 2,
    AXIS_SEGMENTS: 32,
    PLANE_SEGMENTS: 1,
    POINT_SEGMENTS: 16,
    DASHED_LINE_SCALE: 0.1,
    DASHED_LINE_GAP: 0.05,
});

// ═══════════════════════════════════════════════════════════════════════════
// 8. FUNDAMENTAL ROTATION MATRICES
// ═══════════════════════════════════════════════════════════════════════════

const cos30 = Math.cos(Math.PI / 6);
const sin30 = Math.sin(Math.PI / 6);
const cos45 = Math.cos(Math.PI / 4);
const sin45 = Math.sin(Math.PI / 4);
const cos60 = Math.cos(Math.PI / 3);
const sin60 = Math.sin(Math.PI / 3);
const cos90 = 0;
const sin90 = 1;
const cos120 = Math.cos(2 * Math.PI / 3);
const sin120 = Math.sin(2 * Math.PI / 3);

/**
 * Fundamental symmetry operation matrices.
 * All matrices are 3x3, row-major order.
 * det(R) = +1 for proper rotations
 * det(R) = -1 for improper operations (reflections, rotoinversions)
 */
export const FUNDAMENTAL_MATRICES = Object.freeze({
    // Identity
    E: [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1]
    ],

    // Inversion through origin
    I: [
        [-1, 0, 0],
        [0, -1, 0],
        [0, 0, -1]
    ],

    // 2-fold rotation about Z (C2z)
    C2z: [
        [-1, 0, 0],
        [0, -1, 0],
        [0, 0, 1]
    ],

    // 2-fold rotation about Y (C2y)
    C2y: [
        [-1, 0, 0],
        [0, 1, 0],
        [0, 0, -1]
    ],

    // 2-fold rotation about X (C2x)
    C2x: [
        [1, 0, 0],
        [0, -1, 0],
        [0, 0, -1]
    ],

    // 3-fold rotation about Z (C3z) - 120° counterclockwise
    C3z: [
        [cos120, -sin120, 0],
        [sin120, cos120, 0],
        [0, 0, 1]
    ],

    // 4-fold rotation about Z (C4z) - 90° counterclockwise
    C4z: [
        [cos90, -sin90, 0],
        [sin90, cos90, 0],
        [0, 0, 1]
    ],

    // 6-fold rotation about Z (C6z) - 60° counterclockwise
    C6z: [
        [cos60, -sin60, 0],
        [sin60, cos60, 0],
        [0, 0, 1]
    ],

    // Mirror perpendicular to X (reflection through YZ plane)
    Mx: [
        [-1, 0, 0],
        [0, 1, 0],
        [0, 0, 1]
    ],

    // Mirror perpendicular to Y (reflection through XZ plane)
    My: [
        [1, 0, 0],
        [0, -1, 0],
        [0, 0, 1]
    ],

    // Mirror perpendicular to Z (reflection through XY plane)
    Mz: [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, -1]
    ],

    // 2-fold rotation about [110] diagonal
    C2_110: [
        [0, 1, 0],
        [1, 0, 0],
        [0, 0, -1]
    ],

    // 2-fold rotation about [1-10] diagonal
    C2_1m10: [
        [0, -1, 0],
        [-1, 0, 0],
        [0, 0, -1]
    ],

    // 3-fold rotation about [111] body diagonal (for cubic)
    C3_111: [
        [0, 0, 1],
        [1, 0, 0],
        [0, 1, 0]
    ],

    // Mirror through (110) plane
    M_110: [
        [0, 1, 0],
        [1, 0, 0],
        [0, 0, 1]
    ],

    // Mirror through (1-10) plane
    M_1m10: [
        [0, -1, 0],
        [-1, 0, 0],
        [0, 0, 1]
    ],
});

// ═══════════════════════════════════════════════════════════════════════════
// 9. APPLICATION METADATA
// ═══════════════════════════════════════════════════════════════════════════

export const APP_INFO = Object.freeze({
    NAME: '32 Point Groups Crystallography Visualizer',
    VERSION: '1.0.0',
    DESCRIPTION: 'Research-grade visualization tool for Mineralogical Crystallography',
    AUTHOR: 'Computational Mineralogy Engine',
    BUILD_DATE: new Date().toISOString(),
});

// ═══════════════════════════════════════════════════════════════════════════
// 10. UTILITY: SEEDED RANDOM NUMBER GENERATOR
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Mulberry32 PRNG - Deterministic random number generator.
 * Initialize with RANDOM_SEED for reproducibility.
 */
export function createSeededRandom(seed = RANDOM_SEED) {
    let state = seed;
    return function () {
        state |= 0;
        state = state + 0x6D2B79F5 | 0;
        let t = Math.imul(state ^ state >>> 15, 1 | state);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}

// Export a default seeded random instance
export const seededRandom = createSeededRandom(RANDOM_SEED);
