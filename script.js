/**
 * Map Coloring CSP Simulation
 * Interactive visualization of Constraint Satisfaction Problem
 */

// ===== Configuration & State =====
const CONFIG = {
    colors: {
        red: '#e74c3c',
        green: '#27ae60',
        blue: '#3498db',
        yellow: '#f39c12'
    },
    colorNames: {
        '#e74c3c': '🔴 Main Character Energy',
        '#27ae60': '🟢 Touch Grass Vibe',
        '#3498db': '🔵 Chill Mode',
        '#f39c12': '🟡 Golden Ratio'
    },
    regions: ['MEME', 'NOCAP', 'SIGMA', 'RIZZ', 'VIBE', 'SLAY', 'GRASS'],
    regionNames: {
        'MEME': 'Meme Valley',
        'NOCAP': 'No Cap Zone',
        'SIGMA': 'Sigma Territory',
        'RIZZ': 'Rizz Republic',
        'VIBE': 'Vibe City',
        'SLAY': 'Slay Kingdom',
        'GRASS': 'Touch Grass Isle'
    },
    // Adjacency list - defines which regions share borders
    adjacency: {
        'MEME': ['NOCAP', 'SIGMA'],
        'NOCAP': ['MEME', 'SIGMA', 'RIZZ'],
        'SIGMA': ['MEME', 'NOCAP', 'RIZZ', 'VIBE', 'SLAY'],
        'RIZZ': ['NOCAP', 'SIGMA', 'VIBE'],
        'VIBE': ['SIGMA', 'RIZZ', 'SLAY'],
        'SLAY': ['SIGMA', 'VIBE'],
        'GRASS': []  // Touch Grass Isle has no neighbors (isolated island)
    }
};

// Application State
const state = {
    mode: 'manual',          // 'manual' or 'ai'
    selectedRegion: null,
    assignment: {},          // region -> color
    stepCount: 0,
    backtrackCount: 0,
    isSolving: false,
    stepMode: false,
    stepResolver: null,
    speed: 500
};

// ===== DOM Elements =====
const elements = {
    regions: {},
    tooltip: null,
    colorPalette: null,
    statusMessage: null,
    currentVar: null,
    currentDomain: null,
    tryingColor: null,
    stepCount: null,
    backtrackCount: null,
    regionStatus: null,
    speedSlider: null,
    speedValue: null,
    successModal: null,
    adjacencyLines: null,
    pseudocode: null
};

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    initializeEventListeners();
    resetMap();
});

function initializeElements() {
    // Cache all DOM elements
    CONFIG.regions.forEach(region => {
        elements.regions[region] = document.getElementById(region);
    });

    elements.tooltip = document.getElementById('tooltip');
    elements.colorPalette = document.getElementById('colorPalette');
    elements.statusMessage = document.getElementById('statusMessage');
    elements.currentVar = document.getElementById('currentVar');
    elements.currentDomain = document.getElementById('currentDomain');
    elements.tryingColor = document.getElementById('tryingColor');
    elements.stepCount = document.getElementById('stepCount');
    elements.backtrackCount = document.getElementById('backtrackCount');
    elements.regionStatus = document.getElementById('regionStatus');
    elements.speedSlider = document.getElementById('speedSlider');
    elements.speedValue = document.getElementById('speedValue');
    elements.successModal = document.getElementById('successModal');
    elements.adjacencyLines = document.getElementById('adjacencyLines');
    elements.pseudocode = document.getElementById('pseudocode');
}

function initializeEventListeners() {
    // Mode toggle buttons
    document.getElementById('manualModeBtn').addEventListener('click', () => setMode('manual'));
    document.getElementById('aiModeBtn').addEventListener('click', () => setMode('ai'));

    // Control buttons
    document.getElementById('solveBtn').addEventListener('click', solveWithBacktracking);
    document.getElementById('stepBtn').addEventListener('click', stepByStep);
    document.getElementById('resetBtn').addEventListener('click', resetMap);

    // Region click handlers
    CONFIG.regions.forEach(region => {
        const el = elements.regions[region];
        el.addEventListener('click', () => handleRegionClick(region));
        el.addEventListener('mouseenter', () => handleRegionHover(region));
        el.addEventListener('mouseleave', hideTooltip);
    });

    // Color palette buttons
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const color = btn.dataset.color;
            if (state.selectedRegion) {
                assignColor(state.selectedRegion, color);
            }
        });
    });

    // Speed slider
    elements.speedSlider.addEventListener('input', (e) => {
        state.speed = parseInt(e.target.value);
        elements.speedValue.textContent = `${state.speed}ms`;
    });

    // Modal close
    document.getElementById('closeModal').addEventListener('click', () => {
        elements.successModal.classList.remove('visible');
    });
}

// ===== Mode Management =====
function setMode(mode) {
    state.mode = mode;
    document.getElementById('manualModeBtn').classList.toggle('active', mode === 'manual');
    document.getElementById('aiModeBtn').classList.toggle('active', mode === 'ai');
    
    if (mode === 'manual') {
        showStatus('Manual Mode: Click on a zone to assign a vibe ✨', 'info');
    } else {
        showStatus('AI Mode: Watch the algorithm cook 🔥', 'info');
        hideColorPalette();
        deselectRegion();
    }
}

// ===== Region Interaction =====
function handleRegionClick(region) {
    if (state.isSolving) return;

    if (state.mode === 'manual') {
        selectRegion(region);
    }
}

function selectRegion(region) {
    // Deselect previous
    if (state.selectedRegion) {
        elements.regions[state.selectedRegion].classList.remove('selected');
    }

    // Select new
    state.selectedRegion = region;
    elements.regions[region].classList.add('selected');
    
    // Show color palette
    showColorPalette();
    
    // Highlight adjacency
    highlightAdjacency(region);
    
    // Update status
    const neighbors = CONFIG.adjacency[region].map(r => CONFIG.regionNames[r] || r).join(', ') || 'None (isolated fr)';
    showStatus(`Selected: ${CONFIG.regionNames[region]} | Neighbors: ${neighbors}`, 'info');
}

function deselectRegion() {
    if (state.selectedRegion) {
        elements.regions[state.selectedRegion].classList.remove('selected');
        state.selectedRegion = null;
    }
    hideColorPalette();
    hideAdjacency();
}

function handleRegionHover(region) {
    if (state.isSolving) return;

    const color = state.assignment[region];
    const colorName = color ? CONFIG.colorNames[color] : 'No vibe yet';
    const neighbors = CONFIG.adjacency[region].map(r => CONFIG.regionNames[r] || r).join(', ') || 'None (solo island)';
    const regionName = CONFIG.regionNames[region] || region;
    
    showTooltip(
        `<strong>${regionName}</strong><br>Vibe: ${colorName}<br>Neighbors: ${neighbors}`,
        region
    );
}

// ===== Color Assignment =====
function assignColor(region, color) {
    // Check constraints
    const violation = checkConstraintViolation(region, color);
    
    if (violation) {
        // Show error
        showError(region, violation);
        return false;
    }

    // Assign the color
    state.assignment[region] = color;
    elements.regions[region].style.fill = color;
    
    // Update region status panel
    updateRegionStatus(region, color);
    
    // Check if complete
    if (isComplete()) {
        showSuccess();
    } else {
        const regionName = CONFIG.regionNames[region] || region;
        showStatus(`${regionName} is now ${CONFIG.colorNames[color]} ✨`, 'success');
    }

    // Deselect after coloring
    deselectRegion();
    
    return true;
}

function checkConstraintViolation(region, color) {
    const neighbors = CONFIG.adjacency[region];
    
    for (const neighbor of neighbors) {
        if (state.assignment[neighbor] === color) {
            const neighborName = CONFIG.regionNames[neighbor] || neighbor;
            return `Nah fam! ${neighborName} already has this vibe! 🚫`;
        }
    }
    
    return null;
}

function showError(region, message) {
    elements.regions[region].classList.add('error');
    showStatus(`⚠️ ${message}`, 'error');
    
    // Flash the violating neighbors
    CONFIG.adjacency[region].forEach(neighbor => {
        if (state.assignment[neighbor]) {
            elements.regions[neighbor].classList.add('error');
        }
    });

    setTimeout(() => {
        elements.regions[region].classList.remove('error');
        CONFIG.adjacency[region].forEach(neighbor => {
            elements.regions[neighbor].classList.remove('error');
        });
    }, 500);
}

// ===== Tooltip Functions =====
function showTooltip(content, region) {
    const regionEl = elements.regions[region];
    const rect = regionEl.getBoundingClientRect();
    const mapRect = document.getElementById('australiaMap').getBoundingClientRect();
    
    elements.tooltip.innerHTML = content;
    elements.tooltip.classList.add('visible');
    
    // Position tooltip above the region
    const tooltipRect = elements.tooltip.getBoundingClientRect();
    const x = rect.left + rect.width / 2 - mapRect.left - tooltipRect.width / 2;
    const y = rect.top - mapRect.top - tooltipRect.height - 15;
    
    elements.tooltip.style.left = `${Math.max(10, x)}px`;
    elements.tooltip.style.top = `${Math.max(10, y)}px`;
}

function hideTooltip() {
    elements.tooltip.classList.remove('visible');
}

// ===== Color Palette =====
function showColorPalette() {
    elements.colorPalette.classList.add('visible');
}

function hideColorPalette() {
    elements.colorPalette.classList.remove('visible');
}

// ===== Adjacency Visualization =====
function highlightAdjacency(region) {
    elements.adjacencyLines.classList.add('visible');
    
    // Clear all lines first
    document.querySelectorAll('.adj-line').forEach(line => {
        line.classList.remove('active');
    });

    // Activate relevant lines
    CONFIG.adjacency[region].forEach(neighbor => {
        const lineId1 = `${region}-${neighbor}`;
        const lineId2 = `${neighbor}-${region}`;
        
        document.querySelectorAll('.adj-line').forEach(line => {
            if (line.dataset.regions === lineId1 || line.dataset.regions === lineId2) {
                line.classList.add('active');
            }
        });
    });
}

function hideAdjacency() {
    elements.adjacencyLines.classList.remove('visible');
    document.querySelectorAll('.adj-line').forEach(line => {
        line.classList.remove('active');
    });
}

// ===== Status Display =====
function showStatus(message, type = 'info') {
    elements.statusMessage.textContent = message;
    elements.statusMessage.className = `status-message ${type}`;
}

// ===== Region Status Panel =====
function updateRegionStatus(region, color) {
    const item = document.querySelector(`.region-item[data-region="${region}"]`);
    const statusEl = item.querySelector('.status');
    
    if (color) {
        statusEl.textContent = CONFIG.colorNames[color];
        statusEl.className = 'status assigned';
        statusEl.style.backgroundColor = color;
    } else {
        statusEl.textContent = 'No vibe';
        statusEl.className = 'status';
        statusEl.style.backgroundColor = '';
    }
}

function highlightRegionInPanel(region) {
    document.querySelectorAll('.region-item').forEach(item => {
        item.classList.remove('active');
    });
    
    if (region) {
        document.querySelector(`.region-item[data-region="${region}"]`).classList.add('active');
    }
}

// ===== Algorithm State Display =====
function updateAlgorithmState(variable, domain, tryingColor) {
    elements.currentVar.textContent = variable || '-';
    
    // Show domain as color dots
    if (domain && domain.length > 0) {
        elements.currentDomain.innerHTML = domain.map(color => 
            `<span class="color-dot" style="background: ${color}"></span>`
        ).join('');
    } else {
        elements.currentDomain.innerHTML = '-';
    }

    if (tryingColor) {
        elements.tryingColor.innerHTML = `<span class="color-dot" style="background: ${tryingColor}"></span> ${CONFIG.colorNames[tryingColor]}`;
    } else {
        elements.tryingColor.textContent = '-';
    }

    elements.stepCount.textContent = state.stepCount;
    elements.backtrackCount.textContent = state.backtrackCount;
}

// ===== Pseudocode Highlighting =====
function highlightPseudocode(lineNumber) {
    // Clear all highlights
    for (let i = 1; i <= 12; i++) {
        const line = document.getElementById(`line${i}`);
        if (line) line.classList.remove('active');
    }
    
    // Highlight current line
    if (lineNumber) {
        const line = document.getElementById(`line${lineNumber}`);
        if (line) line.classList.add('active');
    }
}

// ===== Constraint Highlighting =====
function highlightConstraint(region1, region2, status) {
    document.querySelectorAll('.constraint').forEach(el => {
        const text = el.textContent;
        if ((text.includes(region1) && text.includes(region2))) {
            el.className = `constraint ${status}`;
        }
    });
}

function clearConstraintHighlights() {
    document.querySelectorAll('.constraint').forEach(el => {
        el.className = 'constraint';
    });
}

// ===== Success Handling =====
function isComplete() {
    return CONFIG.regions.every(region => state.assignment[region]);
}

function showSuccess() {
    elements.successModal.classList.add('visible');
    showStatus('🔥 You ate and left no crumbs! Map completed! 💅', 'success');
}

// ===== Reset Function =====
function resetMap() {
    // Stop any ongoing solving
    state.isSolving = false;
    state.stepMode = false;
    if (state.stepResolver) {
        state.stepResolver();
    }

    // Clear state
    state.assignment = {};
    state.stepCount = 0;
    state.backtrackCount = 0;
    state.selectedRegion = null;

    // Reset visual elements
    CONFIG.regions.forEach(region => {
        elements.regions[region].style.fill = '#e0e0e0';
        elements.regions[region].classList.remove('selected', 'processing', 'error', 'backtrack');
        updateRegionStatus(region, null);
    });

    // Reset UI
    hideColorPalette();
    hideAdjacency();
    hideTooltip();
    clearConstraintHighlights();
    highlightPseudocode(null);
    highlightRegionInPanel(null);
    updateAlgorithmState(null, null, null);
    elements.successModal.classList.remove('visible');
    
    // Enable buttons
    document.getElementById('solveBtn').disabled = false;
    document.getElementById('stepBtn').disabled = false;

    showStatus('Map reset. Let\'s get this bread again! 🍞', 'info');
}

// ===== CSP Backtracking Algorithm =====
async function solveWithBacktracking() {
    if (state.isSolving) return;
    
    state.isSolving = true;
    state.stepMode = false;
    state.stepCount = 0;
    state.backtrackCount = 0;
    state.assignment = {};
    
    // Reset map first
    CONFIG.regions.forEach(region => {
        elements.regions[region].style.fill = '#e0e0e0';
        updateRegionStatus(region, null);
    });

    document.getElementById('solveBtn').disabled = true;
    document.getElementById('stepBtn').disabled = true;
    
    showStatus('🧠 AI is cooking with Backtracking... stand by', 'info');
    
    const result = await backtrack();
    
    if (result) {
        showStatus('✅ Solution found! AI understood the assignment 💯', 'success');
        showSuccess();
    } else {
        showStatus('❌ No solution exists! This is an L fr fr', 'error');
    }
    
    state.isSolving = false;
    document.getElementById('solveBtn').disabled = false;
    document.getElementById('stepBtn').disabled = false;
    highlightPseudocode(null);
    highlightRegionInPanel(null);
}

async function stepByStep() {
    if (state.isSolving) {
        // Continue to next step
        if (state.stepResolver) {
            state.stepResolver();
        }
        return;
    }

    state.isSolving = true;
    state.stepMode = true;
    state.stepCount = 0;
    state.backtrackCount = 0;
    state.assignment = {};
    
    // Reset map first
    CONFIG.regions.forEach(region => {
        elements.regions[region].style.fill = '#e0e0e0';
        updateRegionStatus(region, null);
    });

    document.getElementById('solveBtn').disabled = true;
    document.getElementById('stepBtn').textContent = '⏭️ Next Step';
    
    showStatus('👆 Click "Next Step" to proceed (take your time bestie)', 'warning');
    
    const result = await backtrack();
    
    if (result) {
        showStatus('✅ Solution found! AI understood the assignment 💯', 'success');
        showSuccess();
    } else {
        showStatus('❌ No solution exists! This is an L fr fr', 'error');
    }
    
    state.isSolving = false;
    state.stepMode = false;
    document.getElementById('solveBtn').disabled = false;
    document.getElementById('stepBtn').disabled = false;
    document.getElementById('stepBtn').textContent = '⏭️ Step by Step';
    highlightPseudocode(null);
    highlightRegionInPanel(null);
}

async function backtrack() {
    state.stepCount++;
    
    // Line 1: function BACKTRACK
    await visualizeStep(1);
    
    // Line 2-3: Check if complete
    await visualizeStep(2);
    if (isComplete()) {
        await visualizeStep(3);
        return true;
    }
    
    // Line 4: Select unassigned variable (MRV heuristic)
    await visualizeStep(4);
    const variable = selectUnassignedVariable();
    
    if (!variable) return true;
    
    // Highlight current variable
    elements.regions[variable].classList.add('processing');
    highlightRegionInPanel(variable);
    highlightAdjacency(variable);
    
    // Get available colors (domain)
    const domain = getAvailableColors(variable);
    
    // Line 5: For each color in domain
    await visualizeStep(5);
    
    for (const color of Object.values(CONFIG.colors)) {
        updateAlgorithmState(variable, domain, color);
        
        // Line 6: Check consistency
        await visualizeStep(6);
        
        // Highlight constraints being checked
        CONFIG.adjacency[variable].forEach(neighbor => {
            if (state.assignment[neighbor]) {
                highlightConstraint(variable, neighbor, 'checking');
            }
        });
        
        await delay(state.speed / 2);
        
        if (isConsistent(variable, color)) {
            // Mark constraints as satisfied
            CONFIG.adjacency[variable].forEach(neighbor => {
                if (state.assignment[neighbor]) {
                    highlightConstraint(variable, neighbor, 'satisfied');
                }
            });
            
            // Line 7: Assign color
            await visualizeStep(7);
            state.assignment[variable] = color;
            elements.regions[variable].style.fill = color;
            updateRegionStatus(variable, color);
            
            const varName = CONFIG.regionNames[variable] || variable;
            showStatus(`${varName} is now ${CONFIG.colorNames[color]} 🎨`, 'success');
            
            // Line 8: Recursive call
            await visualizeStep(8);
            elements.regions[variable].classList.remove('processing');
            
            const result = await backtrack();
            
            // Line 9-10: Check result
            await visualizeStep(9);
            if (result) {
                await visualizeStep(10);
                return true;
            }
            
            // Line 11: Backtrack - remove color
            await visualizeStep(11);
            state.backtrackCount++;
            updateAlgorithmState(variable, domain, null);
            elements.backtrackCount.textContent = state.backtrackCount;
            
            // Visual backtrack effect
            elements.regions[variable].classList.add('backtrack');
            showStatus(`⬅️ Backtracking from ${varName}... that didn't pass the vibe check`, 'warning');
            await delay(state.speed);
            
            delete state.assignment[variable];
            elements.regions[variable].style.fill = '#e0e0e0';
            elements.regions[variable].classList.remove('backtrack');
            updateRegionStatus(variable, null);
        } else {
            // Constraint violated
            CONFIG.adjacency[variable].forEach(neighbor => {
                if (state.assignment[neighbor] === color) {
                    highlightConstraint(variable, neighbor, 'violated');
                }
            });
            
            const varName = CONFIG.regionNames[variable] || variable;
            showStatus(`Can't use ${CONFIG.colorNames[color]} for ${varName} - not passing the vibe check 🚫`, 'error');
            await delay(state.speed / 2);
        }
        
        clearConstraintHighlights();
    }
    
    elements.regions[variable].classList.remove('processing');
    hideAdjacency();
    
    // Line 12: Return failure
    await visualizeStep(12);
    return false;
}

function selectUnassignedVariable() {
    // Using MRV (Minimum Remaining Values) heuristic
    let minRemaining = Infinity;
    let selected = null;
    
    for (const region of CONFIG.regions) {
        if (!state.assignment[region]) {
            const remaining = getAvailableColors(region).length;
            if (remaining < minRemaining) {
                minRemaining = remaining;
                selected = region;
            }
        }
    }
    
    return selected;
}

function getAvailableColors(region) {
    const available = [];
    
    for (const color of Object.values(CONFIG.colors)) {
        let valid = true;
        for (const neighbor of CONFIG.adjacency[region]) {
            if (state.assignment[neighbor] === color) {
                valid = false;
                break;
            }
        }
        if (valid) available.push(color);
    }
    
    return available;
}

function isConsistent(region, color) {
    for (const neighbor of CONFIG.adjacency[region]) {
        if (state.assignment[neighbor] === color) {
            return false;
        }
    }
    return true;
}

async function visualizeStep(lineNumber) {
    highlightPseudocode(lineNumber);
    
    if (state.stepMode) {
        // Wait for user to click "Next Step"
        await new Promise(resolve => {
            state.stepResolver = resolve;
        });
    } else {
        await delay(state.speed);
    }
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== Export for potential testing =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, state, backtrack, isConsistent };
}
