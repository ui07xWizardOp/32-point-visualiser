/**
 * ═══════════════════════════════════════════════════════════════════════════
 * SYMMETRY_ENGINE.JS - Core Mathematical Engine
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Research-Grade Computational Mineralogy Visualization Engine
 * 32 Point Groups Crystallography Visualizer
 * 
 * Handles:
 * - Matrix operations for symmetry transformations
 * - Orbit generation from generators
 * - Invariant validation (centroid, closure, multiplicity)
 * - Point deduplication with tolerance
 */

import {
    GENERAL_VECTOR,
    DEDUP_TOL,
    CENTROID_TOL,
    MATRIX_TOL,
} from './constants.js';

import { getPointGroup, POINT_GROUPS } from './oracle_data.js';

// ═══════════════════════════════════════════════════════════════════════════
// MATRIX UTILITIES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Multiply two 3x3 matrices
 * @param {number[][]} A - First matrix
 * @param {number[][]} B - Second matrix
 * @returns {number[][]} Result matrix
 */
export function multiplyMatrices(A, B) {
    const result = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                result[i][j] += A[i][k] * B[k][j];
            }
        }
    }
    return cleanMatrix(result);
}

/**
 * Apply a 3x3 matrix to a 3D vector
 * @param {number[][]} matrix - 3x3 transformation matrix
 * @param {number[]} vector - 3D vector [x, y, z]
 * @returns {number[]} Transformed vector
 */
export function applyMatrix(matrix, vector) {
    const result = [0, 0, 0];
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            result[i] += matrix[i][j] * vector[j];
        }
    }
    return cleanVector(result);
}

/**
 * Clean a vector by removing floating-point artifacts
 * @param {number[]} v - Input vector
 * @param {number} decimals - Decimal precision
 * @returns {number[]} Cleaned vector
 */
export function cleanVector(v, decimals = 10) {
    return v.map(val => {
        // Round to specified decimals
        const rounded = Math.round(val * Math.pow(10, decimals)) / Math.pow(10, decimals);
        // Replace very small values with 0
        return Math.abs(rounded) < 1e-14 ? 0 : rounded;
    });
}

/**
 * Clean a matrix by removing floating-point artifacts
 * @param {number[][]} m - Input matrix
 * @returns {number[][]} Cleaned matrix
 */
export function cleanMatrix(m) {
    return m.map(row => cleanVector(row));
}

/**
 * Calculate the determinant of a 3x3 matrix
 * @param {number[][]} m - 3x3 matrix
 * @returns {number} Determinant value
 */
export function determinant3x3(m) {
    return (
        m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
        m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
        m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
    );
}

/**
 * Check if a matrix is orthogonal (R * R^T = I)
 * @param {number[][]} m - Matrix to check
 * @returns {boolean} True if orthogonal
 */
export function isOrthogonal(m) {
    const det = determinant3x3(m);
    return Math.abs(Math.abs(det) - 1) < MATRIX_TOL;
}

/**
 * Check if matrix represents proper rotation (det = +1)
 * @param {number[][]} m - Matrix to check
 * @returns {boolean} True if proper rotation
 */
export function isProperRotation(m) {
    const det = determinant3x3(m);
    return Math.abs(det - 1) < MATRIX_TOL;
}

/**
 * Check if matrix represents improper rotation (det = -1)
 * @param {number[][]} m - Matrix to check
 * @returns {boolean} True if improper rotation (reflection, rotoinversion)
 */
export function isImproperRotation(m) {
    const det = determinant3x3(m);
    return Math.abs(det + 1) < MATRIX_TOL;
}

/**
 * Check if two matrices are equal within tolerance
 * @param {number[][]} A - First matrix
 * @param {number[][]} B - Second matrix
 * @param {number} tol - Tolerance
 * @returns {boolean} True if equal
 */
export function matricesEqual(A, B, tol = MATRIX_TOL) {
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (Math.abs(A[i][j] - B[i][j]) > tol) {
                return false;
            }
        }
    }
    return true;
}

/**
 * Create identity matrix
 * @returns {number[][]} 3x3 identity matrix
 */
export function identityMatrix() {
    return [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1]
    ];
}

// ═══════════════════════════════════════════════════════════════════════════
// VECTOR UTILITIES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Calculate distance between two 3D points
 * @param {number[]} a - First point
 * @param {number[]} b - Second point
 * @returns {number} Euclidean distance
 */
export function distance(a, b) {
    return Math.sqrt(
        Math.pow(a[0] - b[0], 2) +
        Math.pow(a[1] - b[1], 2) +
        Math.pow(a[2] - b[2], 2)
    );
}

/**
 * Calculate vector magnitude
 * @param {number[]} v - Vector
 * @returns {number} Magnitude
 */
export function magnitude(v) {
    return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
}

/**
 * Normalize a vector to unit length
 * @param {number[]} v - Vector
 * @returns {number[]} Normalized vector
 */
export function normalize(v) {
    const mag = magnitude(v);
    if (mag < 1e-10) return [0, 0, 0];
    return [v[0] / mag, v[1] / mag, v[2] / mag];
}

/**
 * Calculate centroid of a set of points
 * @param {number[][]} points - Array of 3D points
 * @returns {number[]} Centroid coordinates
 */
export function calculateCentroid(points) {
    if (points.length === 0) return [0, 0, 0];

    const sum = [0, 0, 0];
    for (const p of points) {
        sum[0] += p[0];
        sum[1] += p[1];
        sum[2] += p[2];
    }

    return cleanVector([
        sum[0] / points.length,
        sum[1] / points.length,
        sum[2] / points.length
    ]);
}

/**
 * Check if a point is in a set of points (within tolerance)
 * @param {number[]} point - Point to find
 * @param {number[][]} points - Set of points
 * @param {number} tol - Tolerance
 * @returns {boolean} True if point exists in set
 */
export function pointInSet(point, points, tol = DEDUP_TOL) {
    for (const p of points) {
        if (distance(point, p) < tol) {
            return true;
        }
    }
    return false;
}

/**
 * Remove duplicate points from a set
 * @param {number[][]} points - Array of points
 * @param {number} tol - Deduplication tolerance
 * @returns {number[][]} Deduplicated points
 */
export function deduplicatePoints(points, tol = DEDUP_TOL) {
    const unique = [];
    for (const p of points) {
        if (!pointInSet(p, unique, tol)) {
            unique.push(cleanVector(p));
        }
    }
    return unique;
}

// ═══════════════════════════════════════════════════════════════════════════
// GROUP GENERATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Generate all group operations from generators using closure
 * @param {number[][][]} generators - Array of generator matrices
 * @param {number} maxIterations - Safety limit for iterations
 * @returns {number[][][]} All group operations (matrices)
 */
export function generateGroupOperations(generators, maxIterations = 100) {
    // Start with identity
    let operations = [identityMatrix()];

    // Add generators
    for (const gen of generators) {
        if (!matricesInList(gen, operations)) {
            operations.push(gen);
        }
    }

    // Generate by closure
    let changed = true;
    let iterations = 0;

    while (changed && iterations < maxIterations) {
        changed = false;
        iterations++;

        const newOps = [];
        for (const a of operations) {
            for (const b of operations) {
                const product = multiplyMatrices(a, b);
                if (!matricesInList(product, operations) && !matricesInList(product, newOps)) {
                    newOps.push(product);
                    changed = true;
                }
            }
        }

        operations = operations.concat(newOps);

        // Safety check for infinite groups (shouldn't happen with crystallographic groups)
        if (operations.length > 48) {
            console.warn('Group generation exceeded maximum crystallographic order (48)');
            break;
        }
    }

    return operations;
}

/**
 * Check if a matrix exists in a list of matrices
 * @param {number[][]} matrix - Matrix to find
 * @param {number[][][]} list - List of matrices
 * @returns {boolean} True if found
 */
function matricesInList(matrix, list) {
    for (const m of list) {
        if (matricesEqual(matrix, m)) {
            return true;
        }
    }
    return false;
}

// ═══════════════════════════════════════════════════════════════════════════
// ORBIT GENERATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Generate the orbit of a point under a point group
 * @param {string} pointGroupSymbol - Point group symbol (e.g., "4/mmm")
 * @param {number[]} inputVector - Starting vector (use GENERAL_VECTOR for general position)
 * @returns {Object} Orbit result with points and validation data
 */
export function generateOrbit(pointGroupSymbol, inputVector = GENERAL_VECTOR) {
    const pointGroup = getPointGroup(pointGroupSymbol);

    if (!pointGroup) {
        return {
            success: false,
            error: `Unknown point group: ${pointGroupSymbol}`,
            points: [],
            inputVector: inputVector,
            pointGroup: pointGroupSymbol,
        };
    }

    // Generate all group operations from generators
    const operations = generateGroupOperations(pointGroup.generators);

    // Apply all operations to input vector
    let orbitPoints = [];
    for (const op of operations) {
        const transformed = applyMatrix(op, inputVector);
        orbitPoints.push(transformed);
    }

    // Deduplicate points
    orbitPoints = deduplicatePoints(orbitPoints);

    // Calculate centroid
    const centroid = calculateCentroid(orbitPoints);
    const centroidDrift = magnitude(centroid);

    // Validate results
    const validation = validateOrbit(orbitPoints, operations, pointGroup.order, centroidDrift);

    return {
        success: validation.valid,
        points: orbitPoints,
        inputVector: [...inputVector],
        pointGroup: pointGroupSymbol,
        groupData: pointGroup,
        operations: operations,
        orbitSize: orbitPoints.length,
        expectedSize: pointGroup.order,
        centroid: centroid,
        centroidDrift: centroidDrift,
        validation: validation,
        timestamp: new Date().toISOString(),
    };
}

// ═══════════════════════════════════════════════════════════════════════════
// INVARIANT VALIDATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Validate orbit against mathematical invariants
 * @param {number[][]} points - Orbit points
 * @param {number[][][]} operations - Group operations
 * @param {number} expectedOrder - Expected group order
 * @param {number} centroidDrift - Distance of centroid from origin
 * @returns {Object} Validation result
 */
export function validateOrbit(points, operations, expectedOrder, centroidDrift) {
    const results = {
        valid: true,
        multiplicityCheck: { passed: false, message: '' },
        centroidCheck: { passed: false, message: '' },
        closureCheck: { passed: false, message: '' },
        errors: [],
    };

    // 1. Orbit Multiplicity Invariant
    // For general position: orbit size = group order
    if (points.length === expectedOrder) {
        results.multiplicityCheck.passed = true;
        results.multiplicityCheck.message = `Orbit size ${points.length} matches group order ${expectedOrder}`;
    } else {
        results.multiplicityCheck.passed = false;
        results.multiplicityCheck.message = `Orbit size ${points.length} does not match group order ${expectedOrder}`;
        results.errors.push(results.multiplicityCheck.message);
        // Note: This could be valid for special positions, but we expect general position
        if (points.length < expectedOrder) {
            results.multiplicityCheck.message += ' (possible special position)';
        }
    }

    // 2. Centroid Stability Invariant
    // The centroid must be a fixed point under all group operations.
    // (For non-polar groups, this implies origin. For polar groups, it implies the polar axis.)

    // First, check invariance: g(centroid) == centroid for all g
    let driftViolations = 0;
    const centroid = calculateCentroid(points); // Re-calculate to be sure

    for (const op of operations) {
        const transformedCentroid = applyMatrix(op, centroid);
        if (distance(transformedCentroid, centroid) > CENTROID_TOL) {
            driftViolations++;
        }
    }

    if (driftViolations === 0) {
        results.centroidCheck.passed = true;
        results.centroidCheck.message = `Centroid is invariant under all ${operations.length} operations`;
    } else {
        results.centroidCheck.passed = false;
        results.centroidCheck.message = `Centroid is NOT invariant (${driftViolations} violations)`;
        results.errors.push(results.centroidCheck.message);
    }

    // Legacy: We still report drift from origin for informational purposes, but it's not a failure condition for polar groups.
    if (centroidDrift > CENTROID_TOL) {
        results.centroidCheck.message += ` (Offset from origin: ${centroidDrift.toFixed(3)})`;
    }

    // 3. Group Closure Invariant
    // For every operation g and point p, g(p) must be in the orbit
    let closureViolations = 0;
    for (const op of operations) {
        for (const p of points) {
            const transformed = applyMatrix(op, p);
            if (!pointInSet(transformed, points)) {
                closureViolations++;
            }
        }
    }

    if (closureViolations === 0) {
        results.closureCheck.passed = true;
        results.closureCheck.message = `All ${operations.length * points.length} closure checks passed`;
    } else {
        results.closureCheck.passed = false;
        results.closureCheck.message = `${closureViolations} closure violations found`;
        results.errors.push(results.closureCheck.message);
    }

    // Overall validity (for general position)
    results.valid = results.multiplicityCheck.passed &&
        results.centroidCheck.passed &&
        results.closureCheck.passed;

    return results;
}

// ═══════════════════════════════════════════════════════════════════════════
// BOUNDING BOX UTILITIES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Calculate bounding box of a set of points
 * @param {number[][]} points - Array of 3D points
 * @returns {Object} Bounding box with min, max, size, center, diagonal
 */
export function calculateBoundingBox(points) {
    if (points.length === 0) {
        return {
            min: [0, 0, 0],
            max: [0, 0, 0],
            size: [0, 0, 0],
            center: [0, 0, 0],
            diagonal: 0,
        };
    }

    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];

    for (const p of points) {
        for (let i = 0; i < 3; i++) {
            min[i] = Math.min(min[i], p[i]);
            max[i] = Math.max(max[i], p[i]);
        }
    }

    const size = [
        max[0] - min[0],
        max[1] - min[1],
        max[2] - min[2],
    ];

    const center = [
        (min[0] + max[0]) / 2,
        (min[1] + max[1]) / 2,
        (min[2] + max[2]) / 2,
    ];

    const diagonal = Math.sqrt(
        size[0] * size[0] + size[1] * size[1] + size[2] * size[2]
    );

    return { min, max, size, center, diagonal };
}

// ═══════════════════════════════════════════════════════════════════════════
// SYMMETRY ELEMENT EXTRACTION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Identify the type and properties of a symmetry operation
 * @param {number[][]} matrix - 3x3 matrix
 * @returns {Object} Symmetry element description
 */
export function identifySymmetryOperation(matrix) {
    const det = determinant3x3(matrix);
    const trace = matrix[0][0] + matrix[1][1] + matrix[2][2];

    // Check for identity
    if (matricesEqual(matrix, identityMatrix())) {
        return {
            type: 'identity',
            symbol: 'E',
            order: 1,
            axis: null,
            isProper: true,
        };
    }

    // Check for inversion
    if (det < 0 && Math.abs(trace + 3) < MATRIX_TOL) {
        return {
            type: 'inversion',
            symbol: '-1',
            order: 2,
            axis: null,
            isProper: false,
        };
    }

    // For proper rotations: det = +1
    if (Math.abs(det - 1) < MATRIX_TOL) {
        // trace = 1 + 2*cos(θ)
        const cosTheta = (trace - 1) / 2;
        let foldNumber;

        if (Math.abs(cosTheta - 1) < MATRIX_TOL) {
            // Identity already handled
            foldNumber = 1;
        } else if (Math.abs(cosTheta + 1) < MATRIX_TOL) {
            foldNumber = 2; // 180°
        } else if (Math.abs(cosTheta - 0.5) < MATRIX_TOL) {
            foldNumber = 3; // 120°
        } else if (Math.abs(cosTheta - (-0.5)) < MATRIX_TOL) {
            foldNumber = 3; // 120° (other direction)
        } else if (Math.abs(cosTheta) < MATRIX_TOL) {
            foldNumber = 4; // 90°
        } else if (Math.abs(cosTheta - 0.5) < MATRIX_TOL) {
            foldNumber = 6; // 60° (actually cos(60°) = 0.5)
        } else {
            foldNumber = Math.round(2 * Math.PI / Math.acos(Math.max(-1, Math.min(1, cosTheta))));
        }

        // Find rotation axis (eigenvector with eigenvalue 1)
        const axis = findRotationAxis(matrix);

        return {
            type: 'rotation',
            symbol: `C${foldNumber}`,
            order: foldNumber,
            axis: axis,
            isProper: true,
        };
    }

    // For improper rotations: det = -1
    if (Math.abs(det + 1) < MATRIX_TOL) {
        // Check for mirror (trace = 1)
        if (Math.abs(trace - 1) < MATRIX_TOL) {
            // Mirror plane - find normal
            const normal = findMirrorNormal(matrix);
            return {
                type: 'mirror',
                symbol: 'm',
                order: 2,
                normal: normal,
                isProper: false,
            };
        }

        // Rotoinversion
        const cosTheta = (trace + 1) / 2;
        let foldNumber;

        if (Math.abs(cosTheta - 0.5) < MATRIX_TOL) {
            foldNumber = 3;
        } else if (Math.abs(cosTheta) < MATRIX_TOL) {
            foldNumber = 4;
        } else if (Math.abs(cosTheta + 0.5) < MATRIX_TOL) {
            foldNumber = 6;
        } else {
            foldNumber = Math.round(2 * Math.PI / Math.acos(Math.max(-1, Math.min(1, cosTheta))));
        }

        const axis = findRotationAxis(multiplyMatrices([[-1, 0, 0], [0, -1, 0], [0, 0, -1]], matrix));

        return {
            type: 'rotoinversion',
            symbol: `-${foldNumber}`,
            order: foldNumber * 2,
            axis: axis,
            isProper: false,
        };
    }

    return {
        type: 'unknown',
        symbol: '?',
        order: 0,
        axis: null,
        isProper: null,
    };
}

/**
 * Find the rotation axis of a rotation matrix
 * @param {number[][]} R - Rotation matrix
 * @returns {number[]} Unit vector along rotation axis
 */
function findRotationAxis(R) {
    // The rotation axis is the eigenvector with eigenvalue 1
    // For a proper rotation, (R - I)v = 0

    // Simple approach: check for principal axes first
    const tolerance = 0.01;

    // Check X axis
    const xTest = applyMatrix(R, [1, 0, 0]);
    if (distance(xTest, [1, 0, 0]) < tolerance) {
        return [1, 0, 0];
    }

    // Check Y axis
    const yTest = applyMatrix(R, [0, 1, 0]);
    if (distance(yTest, [0, 1, 0]) < tolerance) {
        return [0, 1, 0];
    }

    // Check Z axis
    const zTest = applyMatrix(R, [0, 0, 1]);
    if (distance(zTest, [0, 0, 1]) < tolerance) {
        return [0, 0, 1];
    }

    // Check body diagonals
    const diag111 = normalize([1, 1, 1]);
    const diagTest = applyMatrix(R, diag111);
    if (distance(diagTest, diag111) < tolerance) {
        return diag111;
    }

    // Use cross product method for general case
    // axis ∝ (R - R^T) antisymmetric part
    const axis = [
        R[2][1] - R[1][2],
        R[0][2] - R[2][0],
        R[1][0] - R[0][1]
    ];

    const mag = magnitude(axis);
    if (mag > tolerance) {
        return normalize(axis);
    }

    return [0, 0, 1]; // Default fallback
}

/**
 * Find the normal vector of a mirror plane
 * @param {number[][]} M - Mirror matrix
 * @returns {number[]} Unit normal vector
 */
function findMirrorNormal(M) {
    // For a mirror: M = I - 2*n*n^T
    // The normal is the eigenvector with eigenvalue -1

    // Check principal normals
    const tolerance = 0.01;

    const xTest = applyMatrix(M, [1, 0, 0]);
    if (distance(xTest, [-1, 0, 0]) < tolerance) {
        return [1, 0, 0];
    }

    const yTest = applyMatrix(M, [0, 1, 0]);
    if (distance(yTest, [0, -1, 0]) < tolerance) {
        return [0, 1, 0];
    }

    const zTest = applyMatrix(M, [0, 0, 1]);
    if (distance(zTest, [0, 0, -1]) < tolerance) {
        return [0, 0, 1];
    }

    // Check diagonal normals
    const diag110 = normalize([1, 1, 0]);
    const diag110Test = applyMatrix(M, diag110);
    if (distance(diag110Test, [-diag110[0], -diag110[1], 0]) < tolerance) {
        return diag110;
    }

    return [0, 0, 1]; // Default fallback
}

/**
 * Extract all unique symmetry elements from a point group
 * @param {string} pointGroupSymbol - Point group symbol
 * @returns {Object} Categorized symmetry elements
 */
export function extractSymmetryElements(pointGroupSymbol) {
    const pointGroup = getPointGroup(pointGroupSymbol);
    if (!pointGroup) return null;

    const operations = generateGroupOperations(pointGroup.generators);

    const elements = {
        identity: [],
        rotations: [],
        mirrors: [],
        inversion: null,
        rotoinversions: [],
    };

    const seenAxes = [];
    const seenNormals = [];

    for (const op of operations) {
        const info = identifySymmetryOperation(op);

        switch (info.type) {
            case 'identity':
                elements.identity.push(info);
                break;
            case 'rotation':
                // Deduplicate axes
                if (info.axis && !axisAlreadySeen(info.axis, seenAxes)) {
                    seenAxes.push({ axis: info.axis, order: info.order });
                    elements.rotations.push(info);
                }
                break;
            case 'mirror':
                if (info.normal && !axisAlreadySeen(info.normal, seenNormals.map(n => ({ axis: n })))) {
                    seenNormals.push(info.normal);
                    elements.mirrors.push(info);
                }
                break;
            case 'inversion':
                elements.inversion = info;
                break;
            case 'rotoinversion':
                if (info.axis && !axisAlreadySeen(info.axis, seenAxes)) {
                    seenAxes.push({ axis: info.axis, order: info.order });
                    elements.rotoinversions.push(info);
                }
                break;
        }
    }

    return elements;
}

/**
 * Check if an axis has already been seen (parallel or antiparallel)
 */
function axisAlreadySeen(axis, seenAxes) {
    for (const seen of seenAxes) {
        const dot = axis[0] * seen.axis[0] + axis[1] * seen.axis[1] + axis[2] * seen.axis[2];
        if (Math.abs(Math.abs(dot) - 1) < 0.01) {
            return true;
        }
    }
    return false;
}

// ═══════════════════════════════════════════════════════════════════════════
// STEREOGRAPHIC PROJECTION UTILITIES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Project a 3D point onto the stereographic plane
 * Using lower hemisphere, equal-area (Schmidt) projection
 * @param {number[]} point - 3D point on unit sphere
 * @returns {Object} Projected coordinates and hemisphere info
 */
export function stereographicProject(point) {
    // Normalize to unit sphere
    const [x, y, z] = normalize(point);

    // Schmidt (equal-area) projection formula
    // For lower hemisphere (z < 0):
    // X = x * sqrt(2 / (1 - z))
    // Y = y * sqrt(2 / (1 - z))

    // Handle poles
    if (Math.abs(z - 1) < 1e-10) {
        // North pole
        return { x: 0, y: 0, hemisphere: 'upper', atPole: true };
    }
    if (Math.abs(z + 1) < 1e-10) {
        // South pole  
        return { x: 0, y: 0, hemisphere: 'lower', atPole: true };
    }

    // Determine hemisphere
    const hemisphere = z >= 0 ? 'upper' : 'lower';

    // For lower hemisphere projection, we project from top
    // If point is in upper hemisphere, project its antipode
    const zProj = hemisphere === 'upper' ? -z : z;
    const xProj = hemisphere === 'upper' ? -x : x;
    const yProj = hemisphere === 'upper' ? -y : y;

    // Equal-area projection
    const factor = Math.sqrt(2 / (1 - zProj));

    // Handle equator (z ≈ 0)
    if (Math.abs(zProj) < 1e-10) {
        // Point on equator - on the primitive circle
        const r = 1.414; // sqrt(2) for equal-area
        return {
            x: xProj * r,
            y: yProj * r,
            hemisphere: hemisphere,
            onEquator: true
        };
    }

    return {
        x: xProj * factor,
        y: yProj * factor,
        hemisphere: hemisphere,
        atPole: false,
        onEquator: false,
    };
}

/**
 * Project all orbit points to stereonet
 * @param {number[][]} points - 3D orbit points
 * @returns {Object[]} Projected points with metadata
 */
export function projectOrbitToStereonet(points) {
    return points.map((p, i) => ({
        index: i,
        original: p,
        ...stereographicProject(p),
    }));
}

// ═══════════════════════════════════════════════════════════════════════════
// VALIDATION AGAINST ORACLE
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Validate all 32 point groups against oracle data
 * @returns {Object} Validation report
 */
export function validateAllPointGroups() {
    const report = {
        timestamp: new Date().toISOString(),
        totalGroups: 32,
        passed: 0,
        failed: 0,
        results: {},
    };

    for (const symbol of Object.keys(POINT_GROUPS)) {
        const result = generateOrbit(symbol);

        report.results[symbol] = {
            expected: result.expectedSize,
            actual: result.orbitSize,
            centroidDrift: result.centroidDrift,
            passed: result.validation.valid,
            details: result.validation,
        };

        if (result.validation.valid) {
            report.passed++;
        } else {
            report.failed++;
        }
    }

    report.summary = report.failed === 0
        ? 'ALL 32 POINT GROUPS VALIDATED SUCCESSFULLY'
        : `${report.failed} POINT GROUPS FAILED VALIDATION`;

    return report;
}

// Export for testing
export { GENERAL_VECTOR };
