// Panti Detail Page JavaScript

// Get panti ID from URL
const urlParams = new URLSearchParams(window.location.search);
const pantiId = urlParams.get('id');

// Initialize page
function init() {
    if (!pantiId) {
        window.location.href = 'index.html';
        return;
    }

    const panti = getPantiById(pantiId);
    if (!panti) {
        window.location.href = 'index.html';
        return;
    }

    displayPantiInfo(panti);
    displayNeeds(panti.needs);
}

// Display panti information
function displayPantiInfo(panti) {
    document.getElementById('pantiImage').src = panti.image;
    document.getElementById('pantiName').textContent = panti.name;
    document.getElementById('pantiLocation').textContent = panti.location;
    document.getElementById('pantiAddress').textContent = panti.address;
    document.getElementById('pantiPhone').textContent = panti.phone;
    document.getElementById('pantiDescription').textContent = panti.description;
    document.title = `${panti.name} - CareConnect`;
}

// Display needs
function displayNeeds(needs) {
    const needsList = document.getElementById('needsList');
    needsList.innerHTML = '';

    if (needs.length === 0) {
        needsList.innerHTML = '<p class="text-center">Tidak ada kebutuhan saat ini</p>';
        return;
    }

    needs.forEach(need => {
        const progress = calculateProgress(need.received, need.needed);
        const urgencyBadge = getUrgencyColor(need.urgency);
        const urgencyText = getUrgencyText(need.urgency);
        const remaining = need.needed - need.received;

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="flex-between mb-2">
                <h3 class="card-title" style="margin: 0;">${need.name}</h3>
                <span class="badge badge-${urgencyBadge}">${urgencyText}</span>
            </div>
            <p class="card-text">
                <strong>Kategori:</strong> ${need.category}<br>
                <strong>Dibutuhkan:</strong> ${need.needed} ${need.unit}<br>
                <strong>Terkumpul:</strong> ${need.received} ${need.unit}<br>
                <strong>Kekurangan:</strong> ${remaining} ${need.unit}
            </p>
            <div class="progress-container">
                <div class="progress-label">
                    <span>Progress</span>
                    <span>${progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>
            ${remaining > 0 ? `
                <a href="donation.html?pantiId=${pantiId}&needId=${need.id}" class="btn btn-primary btn-block mt-3">
                    Donasi Sekarang
                </a>
            ` : `
                <button class="btn btn-secondary btn-block mt-3" disabled>
                    ✓ Kebutuhan Terpenuhi
                </button>
            `}
        `;
        needsList.appendChild(card);
    });
}

// Check authentication
if (!requireLogin() || isAdmin()) {
    if (isAdmin()) window.location.href = 'panti-dashboard.html';
} else {
    updateNavigation();
    init();
}

function updateNavigation() {
    const navLinks = document.getElementById('navLinks');
    navLinks.innerHTML = `
        <li><a href="index.html">Beranda</a></li>
        <li><a href="profile.html">Profil Saya</a></li>
        <li><a href="tracking.html">Tracking Donasi</a></li>
        <li><a href="#" onclick="logout(); return false;" style="color: var(--danger-color);">Logout</a></li>
    `;
}
