// Profile Page JavaScript

const editModal = document.getElementById('editModal');
const editProfileBtn = document.getElementById('editProfileBtn');
const editProfileForm = document.getElementById('editProfileForm');
const historyFilter = document.getElementById('historyFilter');

// Initialize page
function init() {
    displayProfileInfo();
    displayAchievements();
    displayDonationHistory();
    attachEventListeners();
}

// Display profile information
function displayProfileInfo() {
    const user = getCurrentUser();
    
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('totalDonations').textContent = getUserDonations().length;
    
    // Calculate total amount (only from money donations)
    const totalMoney = getUserDonations()
        .filter(d => d.method === 'uang')
        .reduce((sum, d) => sum + (d.totalPayment || 0), 0);
    
    document.getElementById('totalAmount').textContent = `Rp ${totalMoney.toLocaleString('id-ID')}`;
}

// Display achievements
function displayAchievements() {
    const achievements = document.getElementById('achievements');
    const donationCount = getUserDonations().length;
    
    const achievementsList = [];
    
    if (donationCount >= 1) {
        achievementsList.push({ icon: '🌟', title: 'Donatur Pemula', desc: 'Melakukan donasi pertama' });
    }
    if (donationCount >= 5) {
        achievementsList.push({ icon: '💫', title: 'Dermawan', desc: 'Melakukan 5 donasi' });
    }
    if (donationCount >= 10) {
        achievementsList.push({ icon: '⭐', title: 'Pahlawan Kebaikan', desc: 'Melakukan 10 donasi' });
    }
    
    const completedDonations = getUserDonations().filter(d => d.status === 'diterima').length;
    if (completedDonations >= 1) {
        achievementsList.push({ icon: '✅', title: 'Misi Selesai', desc: 'Donasi pertama diterima' });
    }

    if (achievementsList.length === 0) {
        achievements.innerHTML = '<p style="color: var(--text-light); font-size: 0.875rem;">Belum ada pencapaian. Mulai berdonasi untuk mendapatkan badge!</p>';
        return;
    }

    achievements.innerHTML = achievementsList.map(ach => `
        <div style="
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 0.75rem;
            background-color: var(--bg-light);
            border-radius: 0.5rem;
            margin-bottom: 0.75rem;
        ">
            <div style="font-size: 2rem;">${ach.icon}</div>
            <div>
                <div style="font-weight: 600;">${ach.title}</div>
                <div style="font-size: 0.875rem; color: var(--text-light);">${ach.desc}</div>
            </div>
        </div>
    `).join('');
}

// Display donation history
function displayDonationHistory(filter = 'all') {
    const historyContainer = document.getElementById('donationHistory');
    let donations = getUserDonations();

    if (filter !== 'all') {
        donations = donations.filter(d => d.status === filter);
    }

    if (donations.length === 0) {
        historyContainer.innerHTML = '<p class="text-center" style="color: var(--text-light); padding: 2rem;">Tidak ada riwayat donasi</p>';
        return;
    }

    historyContainer.innerHTML = `
        <div class="table">
            <table style="width: 100%;">
                <thead>
                    <tr>
                        <th>Tanggal</th>
                        <th>Panti</th>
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
                                <td>${donation.date}</td>
                                <td>${donation.pantiName}</td>
                                <td>${donation.itemName}</td>
                                <td>${donation.amount} ${donation.unit}</td>
                                <td>
                                    <span class="badge badge-${statusBadge.color}">
                                        ${statusBadge.text}
                                    </span>
                                </td>
                                <td>
                                    <a href="tracking.html?id=${donation.id}" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.875rem;">
                                        Lihat Detail
                                    </a>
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

// Attach event listeners
function attachEventListeners() {
    editProfileBtn.addEventListener('click', openEditModal);
    editProfileForm.addEventListener('submit', handleProfileUpdate);
    historyFilter.addEventListener('change', (e) => {
        displayDonationHistory(e.target.value);
    });
}

// Open edit modal
function openEditModal() {
    const user = getCurrentUser();
    
    document.getElementById('editName').value = user.name;
    document.getElementById('editEmail').value = user.email;
    document.getElementById('editPhone').value = user.phone;
    document.getElementById('editAddress').value = user.address;
    
    editModal.classList.add('active');
}

// Close edit modal
function closeEditModal() {
    editModal.classList.remove('active');
}

// Handle profile update
function handleProfileUpdate(e) {
    e.preventDefault();
    
    const user = getCurrentUser();
    user.name = document.getElementById('editName').value;
    user.email = document.getElementById('editEmail').value;
    user.phone = document.getElementById('editPhone').value;
    user.address = document.getElementById('editAddress').value;
    
    // Update session
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    
    // Update in CareConnectData
    const userIndex = CareConnectData.users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
        CareConnectData.users[userIndex] = user;
    }
    
    saveData();
    displayProfileInfo();
    closeEditModal();
    
    alert('✓ Profil berhasil diperbarui!');
}

// Close modal when clicking outside
editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});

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
