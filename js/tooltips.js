/**
 * ═══════════════════════════════════════════════════════════════════════════
 * TOOLTIPS.JS - Educational Tooltip System
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Research-Grade Computational Mineralogy Visualization Engine
 * 32 Point Groups Crystallography Visualizer
 * 
 * Provides educational tooltips for symmetry elements
 */

// ═══════════════════════════════════════════════════════════════════════════
// SYMMETRY ELEMENT EDUCATIONAL CONTENT
// ═══════════════════════════════════════════════════════════════════════════

export const SYMMETRY_TOOLTIPS = Object.freeze({
    // Rotation Axes
    rotation: {
        2: {
            title: '2-Fold Rotation Axis (C₂)',
            symbol: '2',
            description: 'A symmetry element that produces an identical configuration after rotation by 180° (360°/2).',
            properties: [
                'Rotation angle: 180°',
                'Number of equivalent positions: 2',
                'Common in monoclinic and orthorhombic crystals'
            ],
            examples: 'Gypsum, Orthoclase, Sulfur'
        },
        3: {
            title: '3-Fold Rotation Axis (C₃)',
            symbol: '3',
            description: 'A symmetry element that produces an identical configuration after rotation by 120° (360°/3).',
            properties: [
                'Rotation angle: 120°',
                'Number of equivalent positions: 3',
                'Characteristic of trigonal and cubic crystals'
            ],
            examples: 'Calcite, Quartz, Tourmaline'
        },
        4: {
            title: '4-Fold Rotation Axis (C₄)',
            symbol: '4',
            description: 'A symmetry element that produces an identical configuration after rotation by 90° (360°/4).',
            properties: [
                'Rotation angle: 90°',
                'Number of equivalent positions: 4',
                'Characteristic of tetragonal crystals'
            ],
            examples: 'Zircon, Rutile, Cassiterite'
        },
        6: {
            title: '6-Fold Rotation Axis (C₆)',
            symbol: '6',
            description: 'A symmetry element that produces an identical configuration after rotation by 60° (360°/6).',
            properties: [
                'Rotation angle: 60°',
                'Number of equivalent positions: 6',
                'Characteristic of hexagonal crystals'
            ],
            examples: 'Beryl, Apatite, Graphite'
        }
    },

    // Rotoinversion Axes
    rotoinversion: {
        1: {
            title: 'Inversion Center (i or 1̄)',
            symbol: '-1',
            description: 'Also called center of symmetry. Every point (x, y, z) has an equivalent point at (-x, -y, -z).',
            properties: [
                'Operation: Inversion through origin',
                'Produces centrosymmetric structures',
                'Present in many common minerals'
            ],
            examples: 'Pyrite, Galena, Halite'
        },
        3: {
            title: '3-Fold Rotoinversion Axis (S₆ or 3̄)',
            symbol: '-3',
            description: 'Combination of 3-fold rotation followed by inversion. Equivalent to a 6-fold rotation followed by reflection.',
            properties: [
                'Rotation: 120° + Inversion',
                'Number of equivalent positions: 6',
                'Found in trigonal crystals'
            ],
            examples: 'Calcite, Dolomite, Corundum'
        },
        4: {
            title: '4-Fold Rotoinversion Axis (S₄ or 4̄)',
            symbol: '-4',
            description: 'Combination of 4-fold rotation (90°) followed by inversion through the center.',
            properties: [
                'Rotation: 90° + Inversion',
                'Number of equivalent positions: 4',
                'Found in tetragonal crystals'
            ],
            examples: 'Chalcopyrite, Stannite, Tetrahedrite'
        },
        6: {
            title: '6-Fold Rotoinversion Axis (S₃ or 6̄)',
            symbol: '-6',
            description: 'Combination of 6-fold rotation (60°) followed by inversion. Equivalent to 3-fold axis with perpendicular mirror.',
            properties: [
                'Rotation: 60° + Inversion',
                'Equivalent to 3/m',
                'Found in hexagonal crystals'
            ],
            examples: 'Covellite, Greenockite'
        }
    },

    // Mirror Planes
    mirror: {
        title: 'Mirror Plane (m or σ)',
        symbol: 'm',
        description: 'A plane of symmetry that reflects all points to equivalent positions on the opposite side.',
        properties: [
            'Reflection symmetry operation',
            'Divides crystal into mirror-image halves',
            'Can be horizontal (σh), vertical (σv), or diagonal (σd)'
        ],
        orientations: {
            horizontal: 'Perpendicular to principal axis',
            vertical: 'Contains the principal axis',
            diagonal: 'Bisects angle between 2-fold axes'
        },
        examples: 'Most minerals exhibit mirror symmetry'
    },

    // Inversion Center
    inversion: {
        title: 'Center of Inversion (i)',
        symbol: 'i',
        description: 'A point through which every atom has an identical atom at an equal distance on the opposite side.',
        properties: [
            'All coordinates inverted: (x,y,z) → (-x,-y,-z)',
            'Creates centrosymmetric structures',
            'Important for physical properties (piezoelectricity requires absence)'
        ],
        significance: 'Centrosymmetric crystals cannot be piezoelectric or pyroelectric',
        examples: 'Halite, Fluorite, Galena'
    }
});

// ═══════════════════════════════════════════════════════════════════════════
// POINT GROUP EDUCATIONAL CONTENT
// ═══════════════════════════════════════════════════════════════════════════

export const CRYSTAL_SYSTEM_TOOLTIPS = Object.freeze({
    TRICLINIC: {
        title: 'Triclinic Crystal System',
        description: 'The lowest symmetry crystal system with no symmetry constraints.',
        constraints: 'a ≠ b ≠ c, α ≠ β ≠ γ ≠ 90°',
        pointGroups: ['1', '-1'],
        examples: 'Plagioclase feldspar, Kyanite, Axinite'
    },
    MONOCLINIC: {
        title: 'Monoclinic Crystal System',
        description: 'Contains one 2-fold axis or one mirror plane.',
        constraints: 'a ≠ b ≠ c, α = γ = 90°, β ≠ 90°',
        pointGroups: ['2', 'm', '2/m'],
        examples: 'Gypsum, Orthoclase, Augite, Hornblende'
    },
    ORTHORHOMBIC: {
        title: 'Orthorhombic Crystal System',
        description: 'Contains three mutually perpendicular 2-fold axes or mirror planes.',
        constraints: 'a ≠ b ≠ c, α = β = γ = 90°',
        pointGroups: ['222', 'mm2', 'mmm'],
        examples: 'Olivine, Topaz, Aragonite, Barite'
    },
    TETRAGONAL: {
        title: 'Tetragonal Crystal System',
        description: 'Contains one 4-fold axis.',
        constraints: 'a = b ≠ c, α = β = γ = 90°',
        pointGroups: ['4', '-4', '4/m', '422', '4mm', '-42m', '4/mmm'],
        examples: 'Zircon, Rutile, Cassiterite, Vesuvianite'
    },
    TRIGONAL: {
        title: 'Trigonal Crystal System',
        description: 'Contains one 3-fold axis. Sometimes classified under hexagonal.',
        constraints: 'a = b ≠ c, α = β = 90°, γ = 120° (hexagonal axes)',
        pointGroups: ['3', '-3', '32', '3m', '-3m'],
        examples: 'Quartz, Calcite, Tourmaline, Corundum'
    },
    HEXAGONAL: {
        title: 'Hexagonal Crystal System',
        description: 'Contains one 6-fold axis.',
        constraints: 'a = b ≠ c, α = β = 90°, γ = 120°',
        pointGroups: ['6', '-6', '6/m', '622', '6mm', '-6m2', '6/mmm'],
        examples: 'Beryl, Apatite, Graphite, Ice'
    },
    CUBIC: {
        title: 'Cubic (Isometric) Crystal System',
        description: 'The highest symmetry system with four 3-fold axes along body diagonals.',
        constraints: 'a = b = c, α = β = γ = 90°',
        pointGroups: ['23', 'm-3', '432', '-43m', 'm-3m'],
        examples: 'Diamond, Garnet, Pyrite, Halite, Fluorite'
    }
});

// ═══════════════════════════════════════════════════════════════════════════
// TOOLTIP RENDERER
// ═══════════════════════════════════════════════════════════════════════════

let activeTooltip = null;

/**
 * Create and show a tooltip
 * @param {Object} content - Tooltip content object
 * @param {number} x - Screen X position
 * @param {number} y - Screen Y position
 */
export function showTooltip(content, x, y) {
    hideTooltip();

    const tooltip = document.createElement('div');
    tooltip.className = 'symmetry-tooltip';
    tooltip.innerHTML = formatTooltipContent(content);

    const container = document.fullscreenElement || document.body;
    container.appendChild(tooltip);

    // Position tooltip
    const rect = tooltip.getBoundingClientRect();
    const padding = 10;

    let posX = x + padding;
    let posY = y + padding;

    // Keep tooltip on screen
    if (posX + rect.width > window.innerWidth) {
        posX = x - rect.width - padding;
    }
    if (posY + rect.height > window.innerHeight) {
        posY = y - rect.height - padding;
    }

    tooltip.style.left = `${Math.max(padding, posX)}px`;
    tooltip.style.top = `${Math.max(padding, posY)}px`;

    // Animate in
    requestAnimationFrame(() => {
        tooltip.classList.add('visible');
    });

    activeTooltip = tooltip;
}

/**
 * Hide the active tooltip
 */
export function hideTooltip() {
    if (activeTooltip) {
        activeTooltip.classList.remove('visible');
        setTimeout(() => {
            if (activeTooltip && activeTooltip.parentNode) {
                activeTooltip.parentNode.removeChild(activeTooltip);
            }
            activeTooltip = null;
        }, 200);
    }
}

/**
 * Format tooltip content as HTML
 * @param {Object} content - Content object
 * @returns {string} HTML string
 */
function formatTooltipContent(content) {
    let html = `<div class="tooltip-header">
        <span class="tooltip-symbol">${content.symbol || ''}</span>
        <span class="tooltip-title">${content.title}</span>
    </div>`;

    html += `<p class="tooltip-description">${content.description}</p>`;

    if (content.properties && content.properties.length > 0) {
        html += '<ul class="tooltip-properties">';
        for (const prop of content.properties) {
            html += `<li>${prop}</li>`;
        }
        html += '</ul>';
    }

    if (content.examples) {
        html += `<div class="tooltip-examples">
            <span class="tooltip-label">Examples:</span> ${content.examples}
        </div>`;
    }

    return html;
}

/**
 * Get tooltip content for a symmetry element type
 * @param {string} type - Element type ('rotation', 'rotoinversion', 'mirror', 'inversion')
 * @param {number} order - For rotations, the fold number
 * @returns {Object} Tooltip content
 */
export function getSymmetryTooltipContent(type, order = null) {
    switch (type) {
        case 'rotation':
        case 'rotationAxis':
            return SYMMETRY_TOOLTIPS.rotation[order] || SYMMETRY_TOOLTIPS.rotation[2];
        case 'rotoinversion':
        case 'rotoinversionAxis':
            return SYMMETRY_TOOLTIPS.rotoinversion[order] || SYMMETRY_TOOLTIPS.rotoinversion[1];
        case 'mirror':
        case 'mirrorPlane':
            return SYMMETRY_TOOLTIPS.mirror;
        case 'inversion':
        case 'inversionCenter':
            return SYMMETRY_TOOLTIPS.inversion;
        default:
            return null;
    }
}
