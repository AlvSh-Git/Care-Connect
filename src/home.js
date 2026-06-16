// Home Page JavaScript

// DOM Elements
const needsList = document.getElementById('needsList');
const searchInput = document.getElementById('searchInput');
const locationFilter = document.getElementById('locationFilter');
const categoryFilter = document.getElementById('categoryFilter');
const urgencyFilter = document.getElementById('urgencyFilter');

// Initialize page
function init() {
    populateFilters();
    displayNeeds(getAllNeeds());
    attachEventListeners();
}

// Populate filter dropdowns
function populateFilters() {
    // Locations
    CareConnectData.locations.forEach(location => {
        if (location !== "Semua Lokasi") {
            const option = document.createElement('option');
            option.value = location;
            option.textContent = location;
            locationFilter.appendChild(option);
        }
    });

    // Categories
    CareConnectData.categories.forEach(category => {
        if (category !== "Semua") {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categoryFilter.appendChild(option);
        }
    });
}

// Display needs
function displayNeeds(needs) {
    needsList.innerHTML = '';
    
    if (needs.length === 0) {
        needsList.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">Tidak ada kebutuhan ditemukan</p>';
        return;
    }

    needs.forEach(need => {
        const progress = calculateProgress(need.received, need.needed);
        const urgencyBadge = getUrgencyColor(need.urgency);
        const urgencyText = getUrgencyText(need.urgency);
        const categoryImg = getCategoryImage(need.category, need.image);
        
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="category-image-wrapper">
                <img src="${categoryImg}" alt="${need.category}" class="category-image">
            </div>
            <div class="flex-between mb-2">
                <h3 class="card-title" style="margin: 0;">${need.name}</h3>
                <span class="badge badge-${urgencyBadge}">${urgencyText}</span>
            </div>
            <p class="card-text">
                <strong>📍 ${need.pantiName}</strong><br>
                ${need.pantiLocation}<br>
                Kategori: ${need.category}
            </p>
            <div class="progress-container">
                <div class="progress-label">
                    <span>Terkumpul: ${need.received}/${need.needed} ${need.unit}</span>
                    <span>${progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>
            <div class="flex gap-2 mt-3">
                <a href="panti-detail.html?id=${need.pantiId}" class="btn btn-outline" style="flex: 1;">Lihat Panti</a>
                <a href="donation.html?pantiId=${need.pantiId}&needId=${need.id}" class="btn btn-primary" style="flex: 1;">Donasi</a>
            </div>
        `;
        needsList.appendChild(card);
    });
}

// Filter needs
function filterNeeds() {
    const searchTerm = searchInput.value.toLowerCase();
    const location = locationFilter.value;
    const category = categoryFilter.value;
    const urgency = urgencyFilter.value;

    let filtered = getAllNeeds();

    if (searchTerm) {
        filtered = filtered.filter(need => 
            need.name.toLowerCase().includes(searchTerm) ||
            need.pantiName.toLowerCase().includes(searchTerm) ||
            need.category.toLowerCase().includes(searchTerm)
        );
    }

    if (location) {
        filtered = filtered.filter(need => need.pantiLocation === location);
    }

    if (category) {
        filtered = filtered.filter(need => need.category === category);
    }

    if (urgency) {
        filtered = filtered.filter(need => need.urgency === urgency);
    }

    displayNeeds(filtered);
}

// Attach event listeners
function attachEventListeners() {
    searchInput.addEventListener('input', filterNeeds);
    locationFilter.addEventListener('change', filterNeeds);
    categoryFilter.addEventListener('change', filterNeeds);
    urgencyFilter.addEventListener('change', filterNeeds);
}

// Check authentication
const urlParams = new URLSearchParams(window.location.search);
const isPreview = urlParams.get('preview');

if (!requireLogin()) {
    // Will redirect to login
} else if (isAdmin() && !isPreview) {
    // Redirect admin to dashboard (unless in preview mode)
    window.location.href = 'admin-dashboard.html';
} else if (isPanti() && !isPreview) {
    // Redirect panti to their dashboard (unless in preview mode)
    window.location.href = 'panti-dashboard.html';
} else {
    // Update navigation based on role
    updateNavigation();
    // Initialize when DOM is loaded
    init();
}

function updateNavigation() {
    const navLinks = document.getElementById('navLinks');
    
    if (isAdmin()) {
        navLinks.innerHTML = `
            <li><a href="admin-dashboard.html">← Kembali ke Dashboard</a></li>
            <li><a href="index.html?preview=admin">Beranda</a></li>
            <li><a href="#" onclick="logout(); return false;" style="color: var(--danger-color);">Logout</a></li>
        `;
    } else if (isPanti()) {
        navLinks.innerHTML = `
            <li><a href="panti-dashboard.html">← Kembali ke Dashboard</a></li>
            <li><a href="index.html?preview=panti">Beranda</a></li>
            <li><a href="#" onclick="logout(); return false;" style="color: var(--danger-color);">Logout</a></li>
        `;
    } else {
        navLinks.innerHTML = `
            <li><a href="index.html">Beranda</a></li>
            <li><a href="profile.html">Profil Saya</a></li>
            <li><a href="tracking.html">Tracking Donasi</a></li>
            <li><a href="#" onclick="logout(); return false;" style="color: var(--danger-color);">Logout</a></li>
        `;
    }
}
