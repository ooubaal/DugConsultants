import drugDatabase from './database.js';

let selectedDrugs = [];

const searchInput = document.getElementById('drugSearch');
const suggestionsBox = document.getElementById('suggestions');
const selectedChips = document.getElementById('selectedChips');
const dashboard = document.getElementById('mainDashboard');
const emptyState = document.getElementById('emptyState');

// DOM Elements for results
const interactionList = document.getElementById('interactionList');
const safetyList = document.getElementById('safetyList');
const diseaseList = document.getElementById('diseaseList');

// --- Search Logic ---
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query.length < 1) {
        suggestionsBox.style.display = 'none';
        return;
    }

    const matches = drugDatabase.filter(drug => 
        drug.name.toLowerCase().includes(query) || 
        drug.genericName.toLowerCase().includes(query)
    );

    renderSuggestions(matches);
});

function renderSuggestions(matches) {
    if (matches.length === 0) {
        suggestionsBox.style.display = 'none';
        return;
    }

    suggestionsBox.innerHTML = matches
        .map(drug => `
            <div class="suggestion-item" data-id="${drug.id}">
                <strong>${drug.name}</strong> <small>(${drug.genericName})</small>
            </div>
        `).join('');
    
    suggestionsBox.style.display = 'block';

    // Click to add
    document.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
            const drugId = item.getAttribute('data-id');
            addDrug(drugId);
            searchInput.value = '';
            suggestionsBox.style.display = 'none';
        });
    });
}

// --- Drug Management ---
function addDrug(drugId) {
    if (selectedDrugs.find(d => d.id === drugId)) return; // Prevent duplicates
    
    const drug = drugDatabase.find(d => d.id === drugId);
    selectedDrugs.push(drug);
    renderChips();
    updateAnalysis();
}

function removeDrug(drugId) {
    selectedDrugs = selectedDrugs.filter(d => d.id !== drugId);
    renderChips();
    updateAnalysis();
}

function renderChips() {
    selectedChips.innerHTML = selectedDrugs.map(drug => `
        <div class="chip">
            ${drug.name}
            <button onclick="window.removeDrugUI('${drug.id}')">&times;</button>
        </div>
    `).join('');
    
    // Expose remove function to window for the onclick handler
    window.removeDrugUI = removeDrug;

    const hasDrugs = selectedDrugs.length > 0;
    dashboard.style.display = hasDrugs ? 'grid' : 'none';
    emptyState.style.display = hasDrugs ? 'none' : 'block';
}

// --- Analysis Engine ---
function updateAnalysis() {
    renderInteractions();
    renderSafety();
    renderDiseases();
}

function renderInteractions() {
    if (selectedDrugs.length < 2) {
        interactionList.innerHTML = `<p class="text-muted">Select two or more drugs to check interactions.</p>`;
        return;
    }

    let interactionsFound = [];

    // Check every pair
    for (let i = 0; i < selectedDrugs.length; i++) {
        for (let j = i + 1; j < selectedDrugs.length; j++) {
            const drugA = selectedDrugs[i];
            const drugB = selectedDrugs[j];

            if (drugA.interactions && drugA.interactions[drugB.id]) {
                interactionsFound.push({
                    pair: `${drugA.name} + ${drugB.name}`,
                    note: drugA.interactions[drugB.id]
                });
            } else if (drugB.interactions && drugB.interactions[drugA.id]) {
                interactionsFound.push({
                    pair: `${drugB.name} + ${drugA.name}`,
                    note: drugB.interactions[drugA.id]
                });
            }
        }
    }

    if (interactionsFound.length === 0) {
        interactionList.innerHTML = `<p class="badge badge-safe">No major interactions found among selected drugs.</p>`;
    } else {
        interactionList.innerHTML = interactionsFound.map(inter => `
            <div class="interaction-alert">
                <strong>${inter.pair}</strong>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">${inter.note}</p>
            </div>
        `).join('');
    }
}

function renderSafety() {
    safetyList.innerHTML = selectedDrugs.map(drug => `
        <div class="result-item">
            <strong>${drug.name}</strong>
            <div style="margin-top: 0.5rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
                <span class="badge ${getPregnancyClass(drug.pregnancy)}">Pregnancy: ${drug.pregnancy}</span>
                <span class="badge badge-warning">Lactation: ${drug.lactation}</span>
            </div>
        </div>
    `).join('');
}

function renderDiseases() {
    let diseaseAlerts = [];
    selectedDrugs.forEach(drug => {
        if (drug.diseases) {
            Object.entries(drug.diseases).forEach(([disease, note]) => {
                diseaseAlerts.push({ drug: drug.name, disease, note });
            });
        }
    });

    if (diseaseAlerts.length === 0) {
        diseaseList.innerHTML = `<p class="text-muted">No specific disease contraindications noted.</p>`;
    } else {
        diseaseList.innerHTML = diseaseAlerts.map(alert => `
            <div class="result-item">
                <span class="badge badge-warning" style="margin-bottom: 0.3rem;">${alert.disease}</span>
                <p style="font-size: 0.9rem;"><strong>${alert.drug}:</strong> ${alert.note}</p>
            </div>
        `).join('');
    }
}

function getPregnancyClass(category) {
    if (category.includes('X')) return 'badge-danger';
    if (category.includes('D') || category.includes('C')) return 'badge-warning';
    return 'badge-safe';
}

// Close suggestions on outside click
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
        suggestionsBox.style.display = 'none';
    }
});
