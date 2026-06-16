// Panti Dashboard JavaScript

let currentPantiId = 1; // Default to first panti

const pantiSelect = document.getElementById('pantiSelect');
const statusFilter = document.getElementById('statusFilter');
const needsList = document.getElementById('needsList');
const donationsList = document.getElementById('donationsList');
const updateModal = document.getElementById('updateModal');
const refreshBtn = document.getElementById('refreshBtn');

// Initialize page
function init() {
    // Check if user is panti - restrict to their panti only
    const user = getCurrentUser();
    if (user && user.role === 'panti') {
        currentPantiId = user.pantiId;
        pantiSelect.style.display = 'none'; // Hide selector for panti users
    }
    
    populatePantiSelect();
    updateDashboard();
    attachEventListeners();
}

// Populate panti select
function populatePantiSelect() {
    pantiSelect.innerHTML = '';
    CareConnectData.panti.forEach(panti => {
        const option = document.createElement('option');
        option.value = panti.id;
        option.textContent = panti.name;
        pantiSelect.appendChild(option);
    });
    pantiSelect.value = currentPantiId;
}

// Update dashboard
function updateDashboard() {
    const panti = getPantiById(currentPantiId);
    if (!panti) return;

    updateStats(panti);
    displayNeeds(panti.needs);
    displayIncomingDonations();
}

// Update statistics
function updateStats(panti) {
    const totalNeeds = panti.needs.length;
    const fulfilledNeeds = panti.needs.filter(n => n.received >= n.needed).length;
    const receivedDonations = getUserDonations().filter(d => 
        d.pantiId === panti.id && d.status === 'diterima'
    ).length;

    document.getElementById('totalNeeds').textContent = totalNeeds;
    document.getElementById('fulfilledNeeds').textContent = fulfilledNeeds;
    document.getElementById('receivedDonations').textContent = receivedDonations;
}

// Display needs
function displayNeeds(needs, filter = 'all') {
    let filteredNeeds = needs;

    if (filter === 'active') {
        filteredNeeds = needs.filter(n => n.received < n.needed);
    } else if (filter === 'fulfilled') {
        filteredNeeds = needs.filter(n => n.received >= n.needed);
    }

    if (filteredNeeds.length === 0) {
        needsList.innerHTML = '<p class="text-center" style="color: var(--text-light); padding: 2rem;">Tidak ada kebutuhan</p>';
        return;
    }

    needsList.innerHTML = `
        <div class="table">
            <table style="width: 100%;">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Kategori</th>
                        <th>Dibutuhkan</th>
                        <th>Terkumpul</th>
                        <th>Progress</th>
                        <th>Urgensi</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    ${filteredNeeds.map(need => {
                        const progress = calculateProgress(need.received, need.needed);
                        const urgencyBadge = getUrgencyColor(need.urgency);
                        const urgencyText = getUrgencyText(need.urgency);
                        const isFulfilled = need.received >= need.needed;
                        
                        return `
                            <tr>
                                <td><strong>${need.name}</strong></td>
                                <td>${need.category}</td>
                                <td>${need.needed} ${need.unit}</td>
                                <td>${need.received} ${need.unit}</td>
                                <td>
                                    <div class="progress-bar" style="width: 100px;">
                                        <div class="progress-fill" style="width: ${progress}%"></div>
                                    </div>
                                    <small style="color: var(--text-light);">${progress}%</small>
                                </td>
                                <td>
                                    <span class="badge badge-${urgencyBadge}">
                                        ${urgencyText}
                                    </span>
                                </td>
                                <td>
                                    <div style="display: flex; gap: 0.5rem;">
                                        <a href="add-need.html?id=${currentPantiId}&needId=${need.id}" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.875rem;">
                                            Edit
                                        </a>
                                        ${isFulfilled ? `
                                            <button class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.875rem;" disabled>
                                                ✓ Terpenuhi
                                            </button>
                                        ` : ''}
                                    </div>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// Display incoming donations
function displayIncomingDonations() {
    const donations = getUserDonations().filter(d => d.pantiId === parseInt(currentPantiId));

    if (donations.length === 0) {
        donationsList.innerHTML = '<p class="text-center" style="color: var(--text-light); padding: 2rem;">Belum ada donasi masuk</p>';
        return;
    }

    donationsList.innerHTML = `
        <div class="table">
            <table style="width: 100%;">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Tanggal</th>
                        <th>Donatur</th>
                        <th>Item</th>
                        <th>Jumlah</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    ${donations.map(donation => {
                        const statusBadge = getStatusBadge(donation.status);
                        
                        return `
                            <tr>
                                <td>#${donation.id}</td>
                                <td>${donation.date}</td>
                                <td>${donation.donorName}</td>
                                <td>${donation.itemName}</td>
                                <td>${donation.amount} ${donation.unit}</td>
                                <td>
                                    <span class="badge badge-${statusBadge.color}">
                                        ${statusBadge.text}
                                    </span>
                                </td>
                                <td>
                                    ${donation.status !== 'diterima' ? `
                                        <button onclick="openUpdateModal(${donation.id})" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.875rem;">
                                            Update Status
                                        </button>
                                    ` : `
                                        <span style="color: var(--secondary-color);">✓ Selesai</span>
                                    `}
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// Get status badge
function getStatusBadge(status) {
    switch(status) {
        case 'diproses':
            return { color: 'warning', text: 'Diproses' };
        case 'dikirim':
            return { color: 'info', text: 'Dikirim' };
        case 'diterima':
            return { color: 'success', text: 'Diterima' };
        default:
            return { color: 'info', text: status };
    }
}

// Open update modal
function openUpdateModal(donationId) {
    const donation = getDonationById(donationId);
    if (!donation) return;

    const currentStepIndex = donation.trackingSteps.findIndex(step => !step.completed);
    const nextStatus = currentStepIndex !== -1 ? donation.trackingSteps[currentStepIndex].status : null;

    const modalBody = document.getElementById('updateModalBody');
    modalBody.innerHTML = `
        <div style="background-color: var(--bg-light); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1.5rem;">
            <p><strong>ID Donasi:</strong> #${donation.id}</p>
            <p><strong>Donatur:</strong> ${donation.donorName}</p>
            <p><strong>Item:</strong> ${donation.itemName}</p>
            <p><strong>Jumlah:</strong> ${donation.amount} ${donation.unit}</p>
            <p><strong>Status Saat Ini:</strong> <span class="badge badge-${getStatusBadge(donation.status).color}">${getStatusBadge(donation.status).text}</span></p>
        </div>

        ${nextStatus ? `
            <div class="alert alert-info mb-3">
                ℹ️ Status berikutnya: <strong>${nextStatus === 'dikirim' ? 'Dikirim' : 'Diterima'}</strong>
            </div>

            <button onclick="updateDonationStatus(${donationId}, '${nextStatus}')" class="btn btn-primary btn-block">
                Update ke Status: ${nextStatus === 'dikirim' ? 'Dikirim' : 'Diterima'}
            </button>
        ` : `
            <div class="alert alert-success">
                ✓ Donasi sudah sampai di status akhir
            </div>
        `}
    `;

    updateModal.classList.add('active');
}

// Close update modal
function closeUpdateModal() {
    updateModal.classList.remove('active');
}

// Update donation status
function updateDonationStatus(donationId, newStatus) {
    const donation = getDonationById(donationId);
    if (!donation) return;

    const stepIndex = donation.trackingSteps.findIndex(step => step.status === newStatus);
    if (stepIndex !== -1) {
        donation.trackingSteps[stepIndex].completed = true;
        donation.trackingSteps[stepIndex].date = new Date().toISOString().split('T')[0];
        donation.status = newStatus;

        // If marked as received, add a photo
        if (newStatus === 'diterima') {
            donation.photo = 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=400';
        }

        saveData();
        closeUpdateModal();
        updateDashboard();
        
        alert(`✓ Status donasi #${donationId} berhasil diupdate ke: ${newStatus === 'dikirim' ? 'Dikirim' : 'Diterima'}`);
    }
}

// Attach event listeners
function attachEventListeners() {
    pantiSelect.addEventListener('change', (e) => {
        currentPantiId = parseInt(e.target.value);
        updateDashboard();
    });

    statusFilter.addEventListener('change', (e) => {
        const panti = getPantiById(currentPantiId);
        if (panti) {
            displayNeeds(panti.needs, e.target.value);
        }
    });

    refreshBtn.addEventListener('click', () => {
        loadData();
        updateDashboard();
        alert('✓ Data berhasil direfresh!');
    });

    updateModal.addEventListener('click', (e) => {
        if (e.target === updateModal) {
            closeUpdateModal();
        }
    });
}

// Check admin or panti authentication
if (!requirePantiOrAdmin()) {
    // Will redirect
} else {
    init();
}
