/**
 * ═══════════════════════════════════════════════════════════════════════════
 * ORACLE_DATA.JS - Complete 32 Point Groups Reference Database
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Research-Grade Computational Mineralogy Visualization Engine
 * 32 Point Groups Crystallography Visualizer
 * 
 * This is the MATHEMATICAL ORACLE - the source of truth for validation.
 * No implementation is accepted without oracle verification.
 */

import { FUNDAMENTAL_MATRICES as FM } from './constants.js';

// ═══════════════════════════════════════════════════════════════════════════
// HELPER: Matrix multiplication
// ═══════════════════════════════════════════════════════════════════════════

function multiplyMatrices(A, B) {
    const result = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                result[i][j] += A[i][k] * B[k][j];
            }
        }
    }
    // Clean up floating point errors
    return result.map(row => row.map(val => Math.abs(val) < 1e-10 ? 0 : val));
}

// Rotoinversion = Inversion * Rotation
function rotoinversion(rotation) {
    return multiplyMatrices(FM.I, rotation);
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPLETE 32 POINT GROUPS DATABASE
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Each point group entry contains:
 * - hermannMauguin: International (Hermann-Mauguin) symbol
 * - schoenflies: Schoenflies symbol
 * - crystalSystem: Crystal system classification
 * - order: Number of symmetry operations (group order)
 * - generators: Minimal set of operations that generate the full group
 * - symmetryElements: Count of each symmetry element type
 * - description: Educational description for geology students
 */
export const POINT_GROUPS = Object.freeze({

    // ═════════════════════════════════════════════════════════════════════════
    // TRICLINIC SYSTEM (2 point groups)
    // ═════════════════════════════════════════════════════════════════════════

    '1': {
        hermannMauguin: '1',
        schoenflies: 'C1',
        crystalSystem: 'TRICLINIC',
        order: 1,
        generators: [FM.E],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 0,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Identity only - no symmetry except the trivial identity operation. The lowest possible symmetry.',
        exampleMinerals: ['Microcline', 'Plagioclase (low-T)', 'Kaolinite'],
    },

    '-1': {
        hermannMauguin: '-1',
        schoenflies: 'Ci',
        crystalSystem: 'TRICLINIC',
        order: 2,
        generators: [FM.I],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 0,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Inversion center only. Every point (x,y,z) has a counterpart at (-x,-y,-z).',
        exampleMinerals: ['Albite', 'Anorthite', 'Wollastonite'],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // MONOCLINIC SYSTEM (3 point groups)
    // ═════════════════════════════════════════════════════════════════════════

    '2': {
        hermannMauguin: '2',
        schoenflies: 'C2',
        crystalSystem: 'MONOCLINIC',
        order: 2,
        generators: [FM.C2z],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 1,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Single 2-fold rotation axis (180° rotation). Non-centrosymmetric.',
        exampleMinerals: ['Clinopyroxene', 'Sphene'],
    },

    'm': {
        hermannMauguin: 'm',
        schoenflies: 'Cs',
        crystalSystem: 'MONOCLINIC',
        order: 2,
        generators: [FM.Mz],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 0,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 1,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Single mirror plane. Reflection symmetry only. Non-centrosymmetric.',
        exampleMinerals: ['Hilgardite'],
    },

    '2/m': {
        hermannMauguin: '2/m',
        schoenflies: 'C2h',
        crystalSystem: 'MONOCLINIC',
        order: 4,
        generators: [FM.C2z, FM.Mz],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 1,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 1,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: '2-fold axis perpendicular to a mirror plane. Centrosymmetric. Most common monoclinic class.',
        exampleMinerals: ['Orthoclase', 'Gypsum', 'Hornblende', 'Biotite', 'Muscovite', 'Augite'],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // ORTHORHOMBIC SYSTEM (3 point groups)
    // ═════════════════════════════════════════════════════════════════════════

    '222': {
        hermannMauguin: '222',
        schoenflies: 'D2',
        crystalSystem: 'ORTHORHOMBIC',
        order: 4,
        generators: [FM.C2z, FM.C2y],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 3,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Three mutually perpendicular 2-fold axes. Non-centrosymmetric.',
        exampleMinerals: ['Epsomite', 'Struvite'],
    },

    'mm2': {
        hermannMauguin: 'mm2',
        schoenflies: 'C2v',
        crystalSystem: 'ORTHORHOMBIC',
        order: 4,
        generators: [FM.Mx, FM.My],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 1,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 2,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Two perpendicular mirrors with a 2-fold axis at their intersection. Polar, non-centrosymmetric.',
        exampleMinerals: ['Hemimorphite', 'Bertrandite'],
    },

    'mmm': {
        hermannMauguin: 'mmm',
        schoenflies: 'D2h',
        crystalSystem: 'ORTHORHOMBIC',
        order: 8,
        generators: [FM.C2z, FM.C2y, FM.I],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 3,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 3,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Three perpendicular mirrors, three 2-fold axes, and inversion center. Full orthorhombic symmetry.',
        exampleMinerals: ['Olivine', 'Topaz', 'Aragonite', 'Barite', 'Sulfur', 'Staurolite'],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // TETRAGONAL SYSTEM (7 point groups)
    // ═════════════════════════════════════════════════════════════════════════

    '4': {
        hermannMauguin: '4',
        schoenflies: 'C4',
        crystalSystem: 'TETRAGONAL',
        order: 4,
        generators: [FM.C4z],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 1,
            rotation3: 0,
            rotation4: 1,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Single 4-fold rotation axis. Non-centrosymmetric, chiral.',
        exampleMinerals: ['Wulfenite (some)'],
    },

    '-4': {
        hermannMauguin: '-4',
        schoenflies: 'S4',
        crystalSystem: 'TETRAGONAL',
        order: 4,
        generators: [rotoinversion(FM.C4z)],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 1,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 1,
            rotoinversion6: 0,
        },
        description: '4-fold rotoinversion axis (90° rotation + inversion). Non-centrosymmetric.',
        exampleMinerals: ['Cahnite'],
    },

    '4/m': {
        hermannMauguin: '4/m',
        schoenflies: 'C4h',
        crystalSystem: 'TETRAGONAL',
        order: 8,
        generators: [FM.C4z, FM.Mz],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 1,
            rotation3: 0,
            rotation4: 1,
            rotation6: 0,
            mirror: 1,
            rotoinversion3: 0,
            rotoinversion4: 1,
            rotoinversion6: 0,
        },
        description: '4-fold axis perpendicular to a mirror plane. Centrosymmetric.',
        exampleMinerals: ['Scheelite', 'Scapolite'],
    },

    '422': {
        hermannMauguin: '422',
        schoenflies: 'D4',
        crystalSystem: 'TETRAGONAL',
        order: 8,
        generators: [FM.C4z, FM.C2x],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 5,
            rotation3: 0,
            rotation4: 1,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: '4-fold axis with four 2-fold axes perpendicular to it. Non-centrosymmetric, chiral.',
        exampleMinerals: ['Cristobalite (β)'],
    },

    '4mm': {
        hermannMauguin: '4mm',
        schoenflies: 'C4v',
        crystalSystem: 'TETRAGONAL',
        order: 8,
        generators: [FM.C4z, FM.Mx],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 1,
            rotation3: 0,
            rotation4: 1,
            rotation6: 0,
            mirror: 4,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: '4-fold axis with four vertical mirror planes. Polar, non-centrosymmetric.',
        exampleMinerals: ['Diaboleite'],
    },

    '-42m': {
        hermannMauguin: '-42m',
        schoenflies: 'D2d',
        crystalSystem: 'TETRAGONAL',
        order: 8,
        generators: [rotoinversion(FM.C4z), FM.C2x],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 3,
            rotation3: 0,
            rotation4: 0,
            rotation6: 0,
            mirror: 2,
            rotoinversion3: 0,
            rotoinversion4: 1,
            rotoinversion6: 0,
        },
        description: '4-fold rotoinversion with 2-fold axes and diagonal mirrors. Non-centrosymmetric.',
        exampleMinerals: ['Chalcopyrite', 'Stannite'],
    },

    '4/mmm': {
        hermannMauguin: '4/mmm',
        schoenflies: 'D4h',
        crystalSystem: 'TETRAGONAL',
        order: 16,
        generators: [FM.C4z, FM.C2x, FM.I],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 5,
            rotation3: 0,
            rotation4: 1,
            rotation6: 0,
            mirror: 5,
            rotoinversion3: 0,
            rotoinversion4: 1,
            rotoinversion6: 0,
        },
        description: 'Full tetragonal symmetry with all possible symmetry elements. Centrosymmetric.',
        exampleMinerals: ['Zircon', 'Rutile', 'Cassiterite', 'Anatase', 'Vesuvianite'],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // TRIGONAL SYSTEM (5 point groups)
    // ═════════════════════════════════════════════════════════════════════════

    '3': {
        hermannMauguin: '3',
        schoenflies: 'C3',
        crystalSystem: 'TRIGONAL',
        order: 3,
        generators: [FM.C3z],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 0,
            rotation3: 1,
            rotation4: 0,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Single 3-fold rotation axis. Non-centrosymmetric, chiral.',
        exampleMinerals: ['Carlinite'],
    },

    '-3': {
        hermannMauguin: '-3',
        schoenflies: 'S6',
        crystalSystem: 'TRIGONAL',
        order: 6,
        generators: [rotoinversion(FM.C3z)],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 0,
            rotation3: 1,
            rotation4: 0,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 1,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: '3-fold rotoinversion axis (equivalent to 3-fold axis + inversion center). Centrosymmetric.',
        exampleMinerals: ['Dolomite', 'Ilmenite'],
    },

    '32': {
        hermannMauguin: '32',
        schoenflies: 'D3',
        crystalSystem: 'TRIGONAL',
        order: 6,
        generators: [FM.C3z, FM.C2x],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 3,
            rotation3: 1,
            rotation4: 0,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: '3-fold axis with three 2-fold axes perpendicular to it. Non-centrosymmetric, chiral.',
        exampleMinerals: ['Quartz (α)', 'Cinnabar'],
    },

    '3m': {
        hermannMauguin: '3m',
        schoenflies: 'C3v',
        crystalSystem: 'TRIGONAL',
        order: 6,
        generators: [FM.C3z, FM.Mx],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 0,
            rotation3: 1,
            rotation4: 0,
            rotation6: 0,
            mirror: 3,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: '3-fold axis with three vertical mirror planes. Polar, non-centrosymmetric.',
        exampleMinerals: ['Tourmaline', 'Pyrargyr ite'],
    },

    '-3m': {
        hermannMauguin: '-3m',
        schoenflies: 'D3d',
        crystalSystem: 'TRIGONAL',
        order: 12,
        generators: [FM.C3z, FM.C2x, FM.I],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 3,
            rotation3: 1,
            rotation4: 0,
            rotation6: 0,
            mirror: 3,
            rotoinversion3: 1,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Full trigonal symmetry. Centrosymmetric.',
        exampleMinerals: ['Calcite', 'Corundum', 'Hematite', 'Brucite'],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // HEXAGONAL SYSTEM (7 point groups)
    // ═════════════════════════════════════════════════════════════════════════

    '6': {
        hermannMauguin: '6',
        schoenflies: 'C6',
        crystalSystem: 'HEXAGONAL',
        order: 6,
        generators: [FM.C6z],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 1,
            rotation3: 1,
            rotation4: 0,
            rotation6: 1,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Single 6-fold rotation axis. Non-centrosymmetric, chiral.',
        exampleMinerals: ['Nepheline'],
    },

    '-6': {
        hermannMauguin: '-6',
        schoenflies: 'C3h',
        crystalSystem: 'HEXAGONAL',
        order: 6,
        generators: [rotoinversion(FM.C6z)],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 0,
            rotation3: 1,
            rotation4: 0,
            rotation6: 0,
            mirror: 1,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 1,
        },
        description: '6-fold rotoinversion axis (equivalent to 3-fold axis + mirror). Non-centrosymmetric.',
        exampleMinerals: ['Greenockite'],
    },

    '6/m': {
        hermannMauguin: '6/m',
        schoenflies: 'C6h',
        crystalSystem: 'HEXAGONAL',
        order: 12,
        generators: [FM.C6z, FM.Mz],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 1,
            rotation3: 1,
            rotation4: 0,
            rotation6: 1,
            mirror: 1,
            rotoinversion3: 1,
            rotoinversion4: 0,
            rotoinversion6: 1,
        },
        description: '6-fold axis perpendicular to a mirror plane. Centrosymmetric.',
        exampleMinerals: ['Apatite'],
    },

    '622': {
        hermannMauguin: '622',
        schoenflies: 'D6',
        crystalSystem: 'HEXAGONAL',
        order: 12,
        generators: [FM.C6z, FM.C2x],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 7,
            rotation3: 1,
            rotation4: 0,
            rotation6: 1,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: '6-fold axis with six 2-fold axes perpendicular to it. Non-centrosymmetric, chiral.',
        exampleMinerals: ['β-Quartz'],
    },

    '6mm': {
        hermannMauguin: '6mm',
        schoenflies: 'C6v',
        crystalSystem: 'HEXAGONAL',
        order: 12,
        generators: [FM.C6z, FM.Mx],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 1,
            rotation3: 1,
            rotation4: 0,
            rotation6: 1,
            mirror: 6,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: '6-fold axis with six vertical mirror planes. Polar, non-centrosymmetric.',
        exampleMinerals: ['Wurtzite', 'Zincite'],
    },

    '-6m2': {
        hermannMauguin: '-6m2',
        schoenflies: 'D3h',
        crystalSystem: 'HEXAGONAL',
        order: 12,
        generators: [rotoinversion(FM.C6z), FM.Mx],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 3,
            rotation3: 1,
            rotation4: 0,
            rotation6: 0,
            mirror: 4,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 1,
        },
        description: '6-fold rotoinversion with mirrors. Non-centrosymmetric.',
        exampleMinerals: ['Benitoite'],
    },

    '6/mmm': {
        hermannMauguin: '6/mmm',
        schoenflies: 'D6h',
        crystalSystem: 'HEXAGONAL',
        order: 24,
        generators: [FM.C6z, FM.C2x, FM.I],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 7,
            rotation3: 1,
            rotation4: 0,
            rotation6: 1,
            mirror: 7,
            rotoinversion3: 1,
            rotoinversion4: 0,
            rotoinversion6: 1,
        },
        description: 'Full hexagonal symmetry with all possible symmetry elements. Centrosymmetric.',
        exampleMinerals: ['Beryl', 'Graphite', 'Molybdenite'],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // CUBIC SYSTEM (5 point groups)
    // ═════════════════════════════════════════════════════════════════════════

    '23': {
        hermannMauguin: '23',
        schoenflies: 'T',
        crystalSystem: 'CUBIC',
        order: 12,
        generators: [FM.C2z, FM.C3_111],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 3,
            rotation3: 4,
            rotation4: 0,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Tetrahedral rotations only: three 2-fold axes and four 3-fold axes. Non-centrosymmetric, chiral.',
        exampleMinerals: ['Ullmannite'],
    },

    'm-3': {
        hermannMauguin: 'm-3',
        schoenflies: 'Th',
        crystalSystem: 'CUBIC',
        order: 24,
        generators: [FM.C2z, FM.C3_111, FM.I],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 3,
            rotation3: 4,
            rotation4: 0,
            rotation6: 0,
            mirror: 3,
            rotoinversion3: 4,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Tetrahedral with inversion (pyritohedral). Centrosymmetric.',
        exampleMinerals: ['Pyrite', 'Cobaltite'],
    },

    '432': {
        hermannMauguin: '432',
        schoenflies: 'O',
        crystalSystem: 'CUBIC',
        order: 24,
        generators: [FM.C4z, FM.C3_111],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 6,
            rotation3: 4,
            rotation4: 3,
            rotation6: 0,
            mirror: 0,
            rotoinversion3: 0,
            rotoinversion4: 0,
            rotoinversion6: 0,
        },
        description: 'Octahedral rotations: three 4-fold, four 3-fold, six 2-fold axes. Non-centrosymmetric, chiral.',
        exampleMinerals: ['Sal ammoniac'],
    },

    '-43m': {
        hermannMauguin: '-43m',
        schoenflies: 'Td',
        crystalSystem: 'CUBIC',
        order: 24,
        generators: [rotoinversion(FM.C4z), FM.C3_111],
        symmetryElements: {
            identity: 1,
            inversion: 0,
            rotation2: 3,
            rotation3: 4,
            rotation4: 0,
            rotation6: 0,
            mirror: 6,
            rotoinversion3: 0,
            rotoinversion4: 3,
            rotoinversion6: 0,
        },
        description: 'Full tetrahedral symmetry with mirrors. Non-centrosymmetric.',
        exampleMinerals: ['Sphalerite', 'Tetrahedrite', 'Sodalite'],
    },

    'm-3m': {
        hermannMauguin: 'm-3m',
        schoenflies: 'Oh',
        crystalSystem: 'CUBIC',
        order: 48,
        generators: [FM.C4z, FM.C3_111, FM.I],
        symmetryElements: {
            identity: 1,
            inversion: 1,
            rotation2: 6,
            rotation3: 4,
            rotation4: 3,
            rotation6: 0,
            mirror: 9,
            rotoinversion3: 4,
            rotoinversion4: 3,
            rotoinversion6: 0,
        },
        description: 'Full cubic (octahedral) symmetry - the highest crystallographic symmetry. Centrosymmetric.',
        exampleMinerals: ['Halite', 'Galena', 'Fluorite', 'Diamond', 'Garnet', 'Spinel', 'Gold', 'Copper'],
    },
});

// ═══════════════════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Get all point groups in a specific crystal system
 */
export function getPointGroupsByCrystalSystem(system) {
    return Object.entries(POINT_GROUPS)
        .filter(([_, data]) => data.crystalSystem === system)
        .map(([symbol, data]) => ({ symbol, ...data }));
}

/**
 * Get point group data by symbol
 */
export function getPointGroup(symbol) {
    return POINT_GROUPS[symbol] || null;
}

/**
 * Get all crystal systems with their point group counts
 */
export function getCrystalSystemSummary() {
    const systems = {};
    for (const [symbol, data] of Object.entries(POINT_GROUPS)) {
        if (!systems[data.crystalSystem]) {
            systems[data.crystalSystem] = [];
        }
        systems[data.crystalSystem].push(symbol);
    }
    return systems;
}

/**
 * Validate that we have exactly 32 point groups
 */
export function validateOracleData() {
    const count = Object.keys(POINT_GROUPS).length;
    if (count !== 32) {
        console.error(`Oracle data error: Expected 32 point groups, found ${count}`);
        return false;
    }

    // Validate each group has required fields
    for (const [symbol, data] of Object.entries(POINT_GROUPS)) {
        const required = ['hermannMauguin', 'schoenflies', 'crystalSystem', 'order', 'generators'];
        for (const field of required) {
            if (!data[field]) {
                console.error(`Oracle data error: Point group ${symbol} missing field ${field}`);
                return false;
            }
        }
    }

    console.log('Oracle data validation passed: 32 point groups verified');
    return true;
}

// ═══════════════════════════════════════════════════════════════════════════
// CRYSTAL SYSTEM ORDER (for UI)
// ═══════════════════════════════════════════════════════════════════════════

export const CRYSTAL_SYSTEM_ORDER = [
    'TRICLINIC',
    'MONOCLINIC',
    'ORTHORHOMBIC',
    'TETRAGONAL',
    'TRIGONAL',
    'HEXAGONAL',
    'CUBIC'
];

// Run validation on load
validateOracleData();
