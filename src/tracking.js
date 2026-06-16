// Tracking Page JavaScript

const donationList = document.getElementById('donationList');
const emptyState = document.getElementById('emptyState');
const detailModal = document.getElementById('detailModal');
const modalBody = document.getElementById('modalBody');

// Check if redirected from payment with specific donation ID
const urlParams = new URLSearchParams(window.location.search);
const highlightId = urlParams.get('id');

// Initialize page
function init() {
    const donations = getUserDonations();
    
    if (donations.length === 0) {
        emptyState.style.display = 'block';
    } else {
        displayDonations(donations);
        
        // Auto-open modal if redirected from payment
        if (highlightId) {
            const donation = getDonationById(highlightId);
            if (donation) {
                setTimeout(() => showDetail(donation), 500);
            }
        }
    }
}

// Display donations
function displayDonations(donations) {
    donationList.innerHTML = '';

    donations.forEach(donation => {
        const statusBadge = getStatusBadge(donation.status);
        const currentStep = getCurrentStep(donation.trackingSteps);
        
        const card = document.createElement('div');
        card.className = 'card';
        if (highlightId && donation.id === parseInt(highlightId)) {
            card.style.border = '2px solid var(--primary-color)';
        }
        
        card.innerHTML = `
            <div class="flex-between mb-2">
                <div>
                    <h3 class="card-title" style="margin: 0;">${donation.itemName}</h3>
                    <p style="color: var(--text-light); margin: 0.25rem 0 0 0;">
                        ID: #${donation.id} • ${donation.date}
                    </p>
                </div>
                <span class="badge badge-${statusBadge.color}">${statusBadge.text}</span>
            </div>
            
            <div class="card-text">
                <p><strong>🏠 Panti:</strong> ${donation.pantiName}</p>
                <p><strong>📦 Jumlah:</strong> ${donation.amount} ${donation.unit}</p>
                <p><strong>💰 Metode:</strong> ${donation.method === 'uang' ? 'Donasi Uang' : 'Donasi Barang'}</p>
                ${donation.method === 'uang' ? `<p><strong>💳 Total:</strong> Rp ${donation.totalPayment.toLocaleString('id-ID')}</p>` : ''}
            </div>

            <!-- Mini Progress Timeline -->
            <div style="margin: 1rem 0;">
                <div style="display: flex; justify-content: space-between; align-items: center; position: relative;">
                    ${donation.trackingSteps.map((step, index) => `
                        <div style="flex: 1; text-align: center; position: relative;">
                            <div style="
                                width: 2rem; 
                                height: 2rem; 
                                border-radius: 50%; 
                                margin: 0 auto 0.5rem auto;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                font-size: 0.875rem;
                                background-color: ${step.completed ? 'var(--secondary-color)' : 'var(--border-color)'};
                                color: ${step.completed ? 'white' : 'var(--text-light)'};
                                position: relative;
                                z-index: 2;
                            ">
                                ${step.completed ? '✓' : (index + 1)}
                            </div>
                            ${index < donation.trackingSteps.length - 1 ? `
                                <div style="
                                    position: absolute;
                                    top: 1rem;
                                    left: 50%;
                                    width: 100%;
                                    height: 2px;
                                    background-color: ${step.completed && donation.trackingSteps[index + 1].completed ? 'var(--secondary-color)' : 'var(--border-color)'};
                                    z-index: 1;
                                "></div>
                            ` : ''}
                            <div style="font-size: 0.75rem; color: var(--text-light);">
                                ${step.status === 'diproses' ? 'Diproses' : step.status === 'dikirim' ? 'Dikirim' : 'Diterima'}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <button onclick="showDetailById(${donation.id})" class="btn btn-primary btn-block">
                Lihat Detail & Tracking
            </button>
        `;
        
        donationList.appendChild(card);
    });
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

// Get current step
function getCurrentStep(steps) {
    return steps.findIndex(step => !step.completed);
}

// Show detail by ID
function showDetailById(id) {
    const donation = getDonationById(id);
    if (donation) {
        showDetail(donation);
    }
}

// Show detail modal
function showDetail(donation) {
    const statusBadge = getStatusBadge(donation.status);
    
    let html = `
        <div style="background-color: var(--bg-light); padding: 1.5rem; border-radius: 0.5rem; margin-bottom: 1.5rem;">
            <div class="flex-between mb-2">
                <h3>ID Donasi: #${donation.id}</h3>
                <span class="badge badge-${statusBadge.color}">${statusBadge.text}</span>
            </div>
            <div style="display: grid; gap: 0.5rem;">
                <p><strong>Tanggal:</strong> ${donation.date}</p>
                <p><strong>Panti:</strong> ${donation.pantiName}</p>
                <p><strong>Item:</strong> ${donation.itemName}</p>
                <p><strong>Jumlah:</strong> ${donation.amount} ${donation.unit}</p>
                <p><strong>Metode:</strong> ${donation.method === 'uang' ? 'Donasi Uang' : 'Donasi Barang'}</p>
                ${donation.method === 'uang' ? `<p><strong>Total Pembayaran:</strong> Rp ${donation.totalPayment.toLocaleString('id-ID')}</p>` : ''}
            </div>
        </div>

        <h3 style="margin-bottom: 1rem;">Status Tracking</h3>
        <div class="status-timeline">
            ${donation.trackingSteps.map((step, index) => {
                const isCompleted = step.completed;
                const isCurrent = !isCompleted && donation.trackingSteps.slice(0, index).every(s => s.completed);
                
                return `
                    <div class="status-item">
                        <div class="status-icon ${isCompleted ? 'completed' : isCurrent ? 'active' : ''}">
                            ${isCompleted ? '✓' : (index + 1)}
                        </div>
                        <div class="status-content">
                            <div class="status-title">
                                ${step.status === 'diproses' ? '📋 Diproses' : step.status === 'dikirim' ? '🚚 Dikirim' : '✅ Diterima'}
                            </div>
                            ${step.date ? `<div class="status-date">${step.date}</div>` : '<div class="status-date" style="color: var(--text-light);">Belum diproses</div>'}
                            ${step.status === 'diproses' && isCompleted ? '<p style="margin-top: 0.5rem; font-size: 0.875rem;">Donasi Anda sedang diproses oleh panti</p>' : ''}
                            ${step.status === 'dikirim' && isCompleted ? '<p style="margin-top: 0.5rem; font-size: 0.875rem;">Donasi sedang dalam perjalanan ke panti</p>' : ''}
                            ${step.status === 'diterima' && isCompleted ? '<p style="margin-top: 0.5rem; font-size: 0.875rem;">Donasi telah diterima oleh panti. Terima kasih atas kebaikan Anda! 🙏</p>' : ''}
                        </div>
                    </div>
                `;
            }).join('')}
        </div>

        ${donation.photo ? `
            <div style="margin-top: 2rem;">
                <h3 style="margin-bottom: 1rem;">📸 Bukti Penerimaan dari Panti</h3>
                <img src="${donation.photo}" alt="Bukti penerimaan" style="width: 100%; border-radius: 0.5rem;">
                <p style="margin-top: 0.5rem; color: var(--text-light); font-size: 0.875rem; text-align: center;">
                    Terima kasih telah membantu! Donasi Anda sangat berarti bagi mereka.
                </p>
            </div>
        ` : ''}

        ${donation.status !== 'diterima' ? `
            <div class="alert alert-info mt-3">
                ℹ️ Status donasi akan diperbarui secara berkala. Anda akan mendapat notifikasi jika ada perubahan status.
            </div>
        ` : ''}
    `;

    modalBody.innerHTML = html;
    detailModal.classList.add('active');
}

// Close modal
function closeModal() {
    detailModal.classList.remove('active');
}

// Close modal when clicking outside
detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) {
        closeModal();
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
