/**
 * ═══════════════════════════════════════════════════════════════════════════
 * MAIN.JS - Application Controller
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * Research-Grade Computational Mineralogy Visualization Engine
 * 32 Point Groups Crystallography Visualizer
 * 
 * Main entry point that orchestrates:
 * - UI interactions
 * - Point group selection
 * - Visualization updates
 * - Export functionality
 */

console.log('main.js: Loading modules...');

import { GENERAL_VECTOR, CRYSTAL_SYSTEMS } from './constants.js';
console.log('main.js: Loaded constants');

import { POINT_GROUPS, CRYSTAL_SYSTEM_ORDER, getPointGroupsByCrystalSystem } from './oracle_data.js';
console.log('main.js: Loaded oracle_data, CRYSTAL_SYSTEM_ORDER =', CRYSTAL_SYSTEM_ORDER);

import { generateOrbit } from './symmetry_engine.js';
console.log('main.js: Loaded symmetry_engine');

import { CrystalPlotter } from './crystal_plotter.js';
console.log('main.js: Loaded crystal_plotter');

import { Stereonet, createStereonet } from './stereonet.js';
console.log('main.js: Loaded stereonet');

import { logger, renderOverlay } from './trace_logger.js';
console.log('main.js: Loaded trace_logger');

import { showTooltip, hideTooltip, getSymmetryTooltipContent } from './tooltips.js';
console.log('main.js: Loaded tooltips');

import { validateAllPointGroups } from './validation.js';
console.log('main.js: Loaded validation');

import { MINERAL_DATA } from './mineral_data.js';
console.log('main.js: Loaded mineral_data');

console.log('main.js: All modules loaded successfully');


const state = {
    activeViewportId: 1,
    isCompareMode: false,
    useCustomVector: false,
    showAxes: true,
    showMirrors: true,
    selectedCrystalSystem: null,
};

// Viewport instances
const viewports = {
    1: { plotter: null, stereonet: null, pointGroup: null, orbitResult: null },
    2: { plotter: null, stereonet: null, pointGroup: null, orbitResult: null }
};

// Get active viewport objects
const getActivePlotter = () => viewports[state.activeViewportId].plotter;
const getActiveStereonet = () => viewports[state.activeViewportId].stereonet;

// ═══════════════════════════════════════════════════════════════════════════
// TOOLTIP HOVER HANDLER
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Handle symmetry element hover for tooltip display
 * @param {Object|null} hoverData - Hover data or null when leaving
 */
function handleSymmetryHover(hoverData) {
    if (hoverData) {
        const content = getSymmetryTooltipContent(hoverData.type, hoverData.order);
        if (content) {
            showTooltip(content, hoverData.x, hoverData.y);
        }
    } else {
        hideTooltip();
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Initialize the application
 */
export function init() {
    console.log('Initializing 32 Point Groups Crystallography Visualizer...');

    try {
        // Initialize Viewport 1
        console.log('Initializing Viewport 1...');
        const v1_3d = document.getElementById('viewer-3d-1');
        const v1_stereo = document.getElementById('stereonet-container-1');

        if (v1_3d) viewports[1].plotter = new CrystalPlotter(v1_3d, handleSymmetryHover);
        if (v1_stereo) {
            viewports[1].stereonet = createStereonet(v1_stereo);
            viewports[1].stereonet.clear();
        }

        // Initialize Viewport 2 (hidden initially)
        console.log('Initializing Viewport 2...');
        const v2_3d = document.getElementById('viewer-3d-2');
        const v2_stereo = document.getElementById('stereonet-container-2');

        if (v2_3d) viewports[2].plotter = new CrystalPlotter(v2_3d, handleSymmetryHover);
        if (v2_stereo) {
            viewports[2].stereonet = createStereonet(v2_stereo);
            viewports[2].stereonet.clear();
        }

        // Build UI
        console.log('Building crystal system selector...');
        buildCrystalSystemSelector();

        console.log('Building point group grid...');
        buildPointGroupGrid();

        console.log('Building control panel...');
        buildControlPanel();

        // Set up event listeners
        console.log('Setting up event listeners...');
        setupEventListeners();

        // Select a default point group
        console.log('Selecting default point group...');
        selectPointGroup('mmm');

        // Add viewport click listeners
        document.getElementById('viewport-1').addEventListener('mousedown', () => activateViewport(1));
        document.getElementById('viewport-2').addEventListener('mousedown', () => activateViewport(2));

        // Mobile Sidebar Toggles
        setupMobileToggles();

        console.log('Initialization complete.');
    } catch (error) {
        console.error('Initialization error:', error);
        console.error('Stack trace:', error.stack);

        // Display error on page
        const container = document.getElementById('point-group-grid');
        if (container) {
            container.innerHTML = `<div style="color: red; padding: 20px;">
                <h3>Initialization Error</h3>
                <p>${error.message}</p>
                <pre style="font-size: 12px; overflow: auto;">${error.stack}</pre>
            </div>`;
        }
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// UI BUILDING
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Build the crystal system filter buttons
 */
function buildCrystalSystemSelector() {
    const container = document.getElementById('crystal-system-selector');
    if (!container) return;

    // Add "All" button
    const allBtn = document.createElement('button');
    allBtn.className = 'crystal-system-btn active';
    allBtn.textContent = 'All';
    allBtn.dataset.system = 'all';
    allBtn.addEventListener('click', () => filterByCrystalSystem(null));
    container.appendChild(allBtn);

    // Add button for each crystal system
    for (const systemKey of CRYSTAL_SYSTEM_ORDER) {
        const system = CRYSTAL_SYSTEMS[systemKey];
        const btn = document.createElement('button');
        btn.className = 'crystal-system-btn';
        btn.textContent = system.name;
        btn.dataset.system = systemKey;
        btn.style.setProperty('--system-color', system.color);
        btn.addEventListener('click', () => filterByCrystalSystem(systemKey));
        container.appendChild(btn);
    }
}

/**
 * Build the point group selection grid
 */
function buildPointGroupGrid() {
    const container = document.getElementById('point-group-grid');
    if (!container) return;

    container.innerHTML = '';

    for (const systemKey of CRYSTAL_SYSTEM_ORDER) {
        const system = CRYSTAL_SYSTEMS[systemKey];
        const groups = getPointGroupsByCrystalSystem(systemKey);

        // System section
        const section = document.createElement('div');
        section.className = 'point-group-section';
        section.dataset.system = systemKey;

        // System header
        const header = document.createElement('div');
        header.className = 'section-header';
        header.innerHTML = `
            <span class="system-dot" style="background: ${system.color}"></span>
            <span class="system-name">${system.name}</span>
            <span class="system-count">${groups.length}</span>
        `;
        section.appendChild(header);

        // Point group buttons
        const grid = document.createElement('div');
        grid.className = 'pg-button-grid';

        for (const group of groups) {
            const btn = document.createElement('button');
            btn.className = 'point-group-btn';
            btn.dataset.symbol = group.symbol;
            btn.innerHTML = `
                <span class="pg-symbol">${group.hermannMauguin}</span>
                <span class="pg-order">n=${group.order}</span>
            `;
            btn.title = `${group.schoenflies} | ${group.description}`;
            btn.addEventListener('click', () => selectPointGroup(group.symbol));
            grid.appendChild(btn);
        }

        section.appendChild(grid);
        container.appendChild(section);
    }
}

/**
 * Build the control panel
 */
function buildControlPanel() {
    const container = document.getElementById('control-panel');
    if (!container) return;

    container.innerHTML = `
        <div class="control-section">
            <h3>Display Options</h3>
            <label class="toggle-control">
                <input type="checkbox" id="toggle-axes" checked>
                <span>Show Rotation Axes</span>
            </label>
            <label class="toggle-control">
                <input type="checkbox" id="toggle-mirrors" checked>
                <span>Show Mirror Planes</span>
            </label>
        </div>

        <div class="control-section">
            <h3>Stereographic Projection</h3>
            <div class="radio-control">
                <label class="radio-item">
                    <input type="radio" name="projection-type" value="schmidt" checked>
                    <span>Schmidt (Equal Area)</span>
                </label>
                <label class="radio-item">
                    <input type="radio" name="projection-type" value="wulff">
                    <span>Wulff (Equal Angle)</span>
                </label>
            </div>
        </div>

        
        <div class="control-section">
            <h3>Custom Vector</h3>
            <label class="toggle-control">
                <input type="checkbox" id="use-custom-vector">
                <span>Use Custom Vector</span>
            </label>
            <div class="vector-inputs" id="vector-inputs">
                <input type="number" id="vec-x" value="1.173" step="0.1" placeholder="X">
                <input type="number" id="vec-y" value="2.317" step="0.1" placeholder="Y">
                <input type="number" id="vec-z" value="3.731" step="0.1" placeholder="Z">
            </div>
        </div>
        
        <div class="control-section">
            <h3>Actions</h3>
            <button class="action-btn" id="btn-reset-camera">
                <span class="icon">📷</span> Reset Camera
            </button>
            <button class="action-btn" id="btn-export-image">
                <span class="icon">💾</span> Export Image
            </button>
            <button class="action-btn" id="btn-download-report">
                <span class="icon">📄</span> Download Report
            </button>
            <button class="action-btn" id="btn-validate-all">
                <span class="icon">✓</span> Validate All 32
            </button>
        </div>
    `;
}

// ═══════════════════════════════════════════════════════════════════════════
// EVENT HANDLERS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Set up all event listeners
 */
function setupEventListeners() {
    // Toggle Compare Mode
    document.getElementById('btn-toggle-compare')?.addEventListener('click', toggleCompareMode);

    // Toggle axes
    document.getElementById('toggle-axes')?.addEventListener('change', (e) => {
        state.showAxes = e.target.checked;
        // Update both viewports
        Object.values(viewports).forEach(vp => {
            if (vp.plotter) vp.plotter.toggleAxes(state.showAxes);
        });
    });

    // Toggle mirrors
    document.getElementById('toggle-mirrors')?.addEventListener('change', (e) => {
        state.showMirrors = e.target.checked;
        Object.values(viewports).forEach(vp => {
            if (vp.plotter) vp.plotter.toggleMirrors(state.showMirrors);
        });
    });

    // Toggle projection type
    document.querySelectorAll('input[name="projection-type"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.checked) {
                // Update both viewports
                Object.values(viewports).forEach(vp => {
                    if (vp.stereonet) {
                        vp.stereonet.setProjectionType(e.target.value);
                        if (vp.orbitResult) {
                            vp.stereonet.visualize(vp.orbitResult);
                        }
                    }
                });
            }
        });
    });

    // Custom vector toggle
    document.getElementById('use-custom-vector')?.addEventListener('change', (e) => {
        state.useCustomVector = e.target.checked;
        const inputs = document.getElementById('vector-inputs');
        if (inputs) {
            inputs.classList.toggle('active', state.useCustomVector);
        }

        // Update active viewport (or both?)
        // Let's update both for consistency if custom vector is global
        [1, 2].forEach(id => updateVisualization(id));
    });

    // Vector input changes
    ['vec-x', 'vec-y', 'vec-z'].forEach(id => {
        document.getElementById(id)?.addEventListener('change', () => {
            if (state.useCustomVector) {
                [1, 2].forEach(id => updateVisualization(id));
            }
        });
    });

    // Reset camera - Active viewport only
    document.getElementById('btn-reset-camera')?.addEventListener('click', () => {
        const activePlotter = getActivePlotter();
        if (activePlotter) {
            activePlotter.resetCamera();
        }
    });

    // Export image - Active viewport only
    document.getElementById('btn-export-image')?.addEventListener('click', exportImages);

    // Download report - Active viewport only
    document.getElementById('btn-download-report')?.addEventListener('click', () => {
        const result = viewports[state.activeViewportId].orbitResult;
        if (result) {
            logger.downloadValidationReport(result);
        }
    });

    // Validate all
    document.getElementById('btn-validate-all')?.addEventListener('click', runFullValidation);

    // Fullscreen listeners for both viewports
    [1, 2].forEach(id => {
        document.getElementById(`btn-fullscreen-3d-${id}`)?.addEventListener('click', () => {
            const panel = document.querySelector(`#viewport-${id} .panel-3d`);
            if (panel) toggleFullscreen(panel);
        });

        document.getElementById(`btn-fullscreen-stereo-${id}`)?.addEventListener('click', () => {
            const panel = document.querySelector(`#viewport-${id} .panel-stereonet`);
            if (panel) toggleFullscreen(panel);
        });
    });

    // Window resize
    window.addEventListener('resize', handleResize);
}

/**
 * Setup Mobile Sidebar Toggles
 */
function setupMobileToggles() {
    const btnMenu = document.getElementById('btn-toggle-menu');
    const btnSettings = document.getElementById('btn-toggle-settings');
    const overlay = document.getElementById('mobile-overlay');
    const sidebar = document.querySelector('.sidebar');
    const rightSidebar = document.querySelector('.right-sidebar');

    function closeAll() {
        sidebar?.classList.remove('mobile-active');
        rightSidebar?.classList.remove('mobile-active');
        overlay?.classList.remove('active');
    }

    // Toggle Left Sidebar (Menu)
    btnMenu?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = sidebar.classList.contains('mobile-active');
        closeAll();
        if (!isOpen) {
            sidebar.classList.add('mobile-active');
            overlay.classList.add('active');
        }
    });

    // Toggle Right Sidebar (Settings)
    btnSettings?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = rightSidebar.classList.contains('mobile-active');
        closeAll();
        if (!isOpen) {
            rightSidebar.classList.add('mobile-active');
            overlay.classList.add('active');
        }
    });

    // Close on overlay click
    overlay?.addEventListener('click', closeAll);

    // Close sidebar when selecting a point group on mobile
    document.querySelectorAll('.point-group-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (window.innerWidth <= 1024) {
                closeAll();
            }
        });
    });
}

/**
 * Toggle fullscreen mode for an element
 */
function toggleFullscreen(element) {
    if (!document.fullscreenElement) {
        // Enter fullscreen
        if (element.requestFullscreen) {
            element.requestFullscreen();
        } else if (element.webkitRequestFullscreen) { // Safari
            element.webkitRequestFullscreen();
        } else if (element.msRequestFullscreen) { // IE11
            element.msRequestFullscreen();
        }
    } else {
        // Exit fullscreen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) { // Safari
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) { // IE11
            document.msExitFullscreen();
        }
    }
}

// Listen for fullscreen changes to resize visualizations
document.addEventListener('fullscreenchange', () => {
    setTimeout(() => {
        handleResize();
    }, 100);
});

/**
 * Handle window resize
 */
function handleResize() {
    [1, 2].forEach(id => {
        const vp = viewports[id];

        if (vp.plotter) {
            vp.plotter.onResize();
        }

        const container = document.getElementById(`stereonet-container-${id}`);
        if (vp.stereonet && container) {
            vp.stereonet.resize(container.clientWidth, container.clientHeight);
            if (vp.orbitResult) {
                vp.stereonet.visualize(vp.orbitResult);
            }
        }
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// VISUALIZATION CONTROL
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Activate a specific viewport
 * @param {number} id - Viewport ID (1 or 2)
 */
function activateViewport(id) {
    state.activeViewportId = id;

    // Update UI classes
    document.querySelectorAll('.viewport').forEach(vp => {
        vp.classList.toggle('active', parseInt(vp.dataset.id) === id);
    });

    // Update sidebar selection to match this viewport's point group
    const currentGroup = viewports[id].pointGroup;
    document.querySelectorAll('.point-group-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.symbol === currentGroup);
    });
}

/**
 * Toggle Comparison Mode
 */
function toggleCompareMode() {
    state.isCompareMode = !state.isCompareMode;
    const btn = document.getElementById('btn-toggle-compare');
    const viewport2 = document.getElementById('viewport-2');
    const mainContent = document.getElementById('main-content');

    if (btn) btn.classList.toggle('active', state.isCompareMode);
    if (mainContent) mainContent.classList.toggle('comparison-mode', state.isCompareMode);

    if (viewport2) {
        viewport2.style.display = state.isCompareMode ? 'flex' : 'none';

        if (state.isCompareMode) {
            // Resize stereonet when showing logic
            if (viewports[2].stereonet) {
                const container = document.getElementById('stereonet-container-2');
                if (container) viewports[2].stereonet.resize(container.clientWidth, container.clientHeight);
            }
            if (viewports[2].plotter) {
                viewports[2].plotter.onResize();
            }
            // If viewport 2 is empty, copy viewport 1? Or leave empty?
            // Let's leave empty or set to default '1' if null
            if (!viewports[2].pointGroup) {
                activateViewport(2);
                selectPointGroup('1');
                activateViewport(1); // switch back
            }
        }
    }

    handleResize();
}

/**
 * Select a point group and update visualization for active viewport
 * @param {string} symbol - Point group symbol
 */
export function selectPointGroup(symbol) {
    const activeId = state.activeViewportId;
    viewports[activeId].pointGroup = symbol;

    // Update button states
    document.querySelectorAll('.point-group-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.symbol === symbol);
    });

    updateVisualization(activeId);
}

/**
 * Filter point groups by crystal system
 * @param {string|null} system - Crystal system key or null for all
 */
function filterByCrystalSystem(system) {
    state.selectedCrystalSystem = system;

    // Update button states
    document.querySelectorAll('.crystal-system-btn').forEach(btn => {
        const isAll = btn.dataset.system === 'all';
        btn.classList.toggle('active',
            (system === null && isAll) || btn.dataset.system === system
        );
    });

    // Show/hide sections
    document.querySelectorAll('.point-group-section').forEach(section => {
        if (system === null) {
            section.style.display = 'block';
        } else {
            section.style.display = section.dataset.system === system ? 'block' : 'none';
        }
    });
}

/**
 * Update visualization for specific viewport
 * @param {number} [viewportId] - Viewport ID (defaults to active)
 */
function updateVisualization(viewportId = state.activeViewportId) {
    const vp = viewports[viewportId];
    if (!vp || !vp.pointGroup) return;

    // Get input vector (global or per viewport?)
    // Using global for now
    let inputVector = [...GENERAL_VECTOR];
    if (state.useCustomVector) {
        inputVector = [
            parseFloat(document.getElementById('vec-x')?.value) || 1,
            parseFloat(document.getElementById('vec-y')?.value) || 2,
            parseFloat(document.getElementById('vec-z')?.value) || 3,
        ];
    }

    // Generate orbit
    const orbitResult = generateOrbit(vp.pointGroup, inputVector);
    vp.orbitResult = orbitResult;

    // Log the run (only for active?)
    if (viewportId === state.activeViewportId) {
        logger.logOrbitRun(orbitResult);
    }

    // Update 3D viewer
    if (vp.plotter) {
        vp.plotter.visualizeOrbit(orbitResult);
        renderOverlay(document.getElementById(`viewer-3d-${viewportId}`), orbitResult);
    }

    // Update stereonet
    if (vp.stereonet) {
        vp.stereonet.visualize(orbitResult);
    }

    // Update info panel
    updateInfoPanel(viewportId);
}

/**
 * Update the information panel for specific viewport
 * @param {number} viewportId 
 */
function updateInfoPanel(viewportId) {
    const panel = document.getElementById(`info-panel-${viewportId}`);
    const result = viewports[viewportId].orbitResult;

    if (!panel || !result) return;

    const groupData = result.groupData;

    panel.innerHTML = `
        <div class="info-header">
            <h2>${result.pointGroup}</h2>
            <span class="schoenflies">${groupData?.schoenflies || ''}</span>
        </div>
        
        <div class="info-grid">
            <div class="info-item">
                <span class="info-label">Crystal System</span>
                <span class="info-value">${groupData?.crystalSystem || 'N/A'}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Group Order</span>
                <span class="info-value">${result.expectedSize}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Orbit Size</span>
                <span class="info-value ${result.orbitSize === result.expectedSize ? 'valid' : 'invalid'}">
                    ${result.orbitSize}
                </span>
            </div>
            <div class="info-item">
                <span class="info-label">Centroid Drift</span>
                <span class="info-value">${result.centroidDrift?.toExponential(2) || 'N/A'}</span>
            </div>
        </div>
        
        <div class="info-description">
            <p>${groupData?.description || ''}</p>
        </div>
        
        ${renderMineralCards(result.pointGroup)}
        
        <div class="validation-status ${result.success ? 'valid' : 'invalid'}">
            ${result.success ? '✓ All invariants satisfied' : '✗ Validation failed'}
        </div>
    `;
}

/**
 * Render mineral cards for a point group
 * @param {string} symbol - Point group symbol
 */
function renderMineralCards(symbol) {
    const minerals = MINERAL_DATA[symbol];
    if (!minerals || minerals.length === 0) return '';

    return `
        <div class="info-minerals">
            <h4>Mineral Examples</h4>
            <div class="mineral-cards">
                ${minerals.map(m => `
                    <div class="mineral-card">
                        <div class="mineral-image" style="background-image: url('${m.image}')" onclick="window.open('${m.image}', '_blank')"></div>
                        <div class="mineral-info">
                            <div class="mineral-name">${m.name}</div>
                            <div class="mineral-formula">${m.formula}</div>
                            <div class="mineral-desc">${m.description}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORT & VALIDATION
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Export current views as images
 */
/**
 * Export current views as images
 */
function exportImages() {
    const activeId = state.activeViewportId;
    const vp = viewports[activeId];

    // Export 3D view
    if (vp.plotter) {
        const img3D = vp.plotter.exportImage();
        downloadImage(img3D, `3d_view_${vp.pointGroup}.png`);
    }

    // Export stereonet
    if (vp.stereonet) {
        const imgStereo = vp.stereonet.exportImage();
        downloadImage(imgStereo, `stereonet_${vp.pointGroup}.png`);
    }
}

/**
 * Download an image
 */
function downloadImage(dataUrl, filename) {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

/**
 * Run validation for all 32 point groups
 */
function runFullValidation() {
    // We need to import this function or define it. 
    // Assuming it was available in scope or I missed the import. 
    // If it relies on global 'crystalPlotter', it might need update.
    // For now, let's leave as is but warn if undefined.
    if (typeof validateAllPointGroups === 'undefined') {
        console.error('validateAllPointGroups is not defined');
        import('./trace_logger.js').then(m => {
            // dynamic import if needed? 
            // actually it's likely I missed the import line in my previous views if it works currently.
        });
        return;
    }

    const btn = document.getElementById('btn-validate-all');
    if (btn) btn.disabled = true;

    console.log('Running full validation of all 32 point groups...');

    setTimeout(() => {
        const report = validateAllPointGroups();

        console.log('Validation complete:', report.summary);
        console.log(`Passed: ${report.passed}/32, Failed: ${report.failed}/32`);

        // Show results
        alert(`Validation Complete!\n\n${report.summary}\n\nPassed: ${report.passed}\nFailed: ${report.failed}`);

        // Download detailed report
        const reportText = JSON.stringify(report, null, 2);
        const blob = new Blob([reportText], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        downloadImage(url, 'full_validation_report.json');

        if (btn) btn.disabled = false;
    }, 100);
}

// ═══════════════════════════════════════════════════════════════════════════
// AUTO-INITIALIZE
// ═══════════════════════════════════════════════════════════════════════════

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for external use
export { state, viewports, logger };
