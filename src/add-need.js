// Add/Edit Need Page JavaScript

// Get parameters from URL
const urlParams = new URLSearchParams(window.location.search);
const pantiId = urlParams.get('id');
const needId = urlParams.get('needId');

const isEditMode = pantiId && needId;

const needForm = document.getElementById('needForm');
const pageTitle = document.getElementById('pageTitle');
const submitBtn = document.getElementById('submitBtn');
const deleteSection = document.getElementById('deleteSection');
const deleteBtn = document.getElementById('deleteBtn');

let currentNeed = null;

// Initialize page
function init() {
    populatePantiSelect();

    if (isEditMode) {
        pageTitle.textContent = 'Edit Kebutuhan';
        submitBtn.textContent = 'Update Kebutuhan';
        deleteSection.style.display = 'block';
        loadNeedData();
    } else if (pantiId) {
        document.getElementById('pantiId').value = pantiId;
    }

    // If user is panti, set and lock panti selection
    const user = getCurrentUser();
    if (user && user.role === 'panti') {
        const pantiSelect = document.getElementById('pantiId');
        pantiSelect.value = user.pantiId;
        pantiSelect.disabled = true;
    }

    attachEventListeners();
}

// Populate panti select
function populatePantiSelect() {
    const pantiSelect = document.getElementById('pantiId');
    pantiSelect.innerHTML = '';
    
    CareConnectData.panti.forEach(panti => {
        const option = document.createElement('option');
        option.value = panti.id;
        option.textContent = panti.name;
        pantiSelect.appendChild(option);
    });
}

// Load need data for editing
function loadNeedData() {
    const panti = getPantiById(pantiId);
    if (!panti) {
        alert('Panti tidak ditemukan!');
        window.location.href = 'panti-dashboard.html';
        return;
    }

    currentNeed = panti.needs.find(n => n.id === parseInt(needId));
    if (!currentNeed) {
        alert('Kebutuhan tidak ditemukan!');
        window.location.href = 'panti-dashboard.html';
        return;
    }

    // Fill form with existing data
    document.getElementById('pantiId').value = pantiId;
    document.getElementById('itemName').value = currentNeed.name;
    document.getElementById('category').value = currentNeed.category;
    document.getElementById('needed').value = currentNeed.needed;
    document.getElementById('unit').value = currentNeed.unit;
    document.getElementById('received').value = currentNeed.received;
    document.querySelector(`input[name="urgency"][value="${currentNeed.urgency}"]`).checked = true;
    
    if (currentNeed.description) {
        document.getElementById('description').value = currentNeed.description;
    }
}

// Attach event listeners
function attachEventListeners() {
    needForm.addEventListener('submit', handleSubmit);
    
    if (isEditMode) {
        deleteBtn.addEventListener('click', handleDelete);
    }
}

// Handle form submission
function handleSubmit(e) {
    e.preventDefault();

    const selectedPantiId = parseInt(document.getElementById('pantiId').value);
    const itemName = document.getElementById('itemName').value.trim();
    const category = document.getElementById('category').value;
    const needed = parseInt(document.getElementById('needed').value);
    const unit = document.getElementById('unit').value.trim();
    const received = parseInt(document.getElementById('received').value) || 0;
    const urgency = document.querySelector('input[name="urgency"]:checked').value;
    const description = document.getElementById('description').value.trim();

    // Validation
    if (received > needed) {
        alert('Jumlah terkumpul tidak boleh lebih dari jumlah dibutuhkan!');
        return;
    }

    const panti = getPantiById(selectedPantiId);
    if (!panti) {
        alert('Panti tidak ditemukan!');
        return;
    }

    if (isEditMode) {
        // Update existing need
        currentNeed.name = itemName;
        currentNeed.category = category;
        currentNeed.needed = needed;
        currentNeed.unit = unit;
        currentNeed.received = received;
        currentNeed.urgency = urgency;
        currentNeed.description = description;

        saveData();
        alert('✓ Kebutuhan berhasil diupdate!');
    } else {
        // Add new need
        const newNeed = {
            id: getNextNeedId(),
            name: itemName,
            category: category,
            needed: needed,
            received: received,
            unit: unit,
            urgency: urgency,
            description: description
        };

        panti.needs.push(newNeed);
        saveData();
        alert('✓ Kebutuhan baru berhasil ditambahkan!');
    }

    window.location.href = 'panti-dashboard.html';
}

// Handle delete
function handleDelete() {
    if (!confirm('Apakah Anda yakin ingin menghapus kebutuhan ini?\n\nAksi ini tidak dapat dibatalkan!')) {
        return;
    }

    const panti = getPantiById(pantiId);
    if (!panti) return;

    const needIndex = panti.needs.findIndex(n => n.id === parseInt(needId));
    if (needIndex !== -1) {
        panti.needs.splice(needIndex, 1);
        saveData();
        alert('✓ Kebutuhan berhasil dihapus!');
        window.location.href = 'panti-dashboard.html';
    }
}

// Get next need ID
function getNextNeedId() {
    let maxId = 0;
    CareConnectData.panti.forEach(panti => {
        panti.needs.forEach(need => {
            if (need.id > maxId) maxId = need.id;
        });
    });
    return maxId + 1;
}

// Check admin or panti authentication
if (!requirePantiOrAdmin()) {
    // Will redirect
} else {
    init();
}
