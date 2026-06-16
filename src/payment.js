// Payment Page JavaScript

let donationData;

// DOM Elements
const donationSummary = document.getElementById('donationSummary');
const paymentMethodSection = document.getElementById('paymentMethodSection');
const shippingSection = document.getElementById('shippingSection');
const paymentDetails = document.getElementById('paymentDetails');
const confirmBtn = document.getElementById('confirmBtn');
const paymentMethodRadios = document.querySelectorAll('input[name="paymentMethod"]');

// Initialize page
function init() {
    // Get donation data from sessionStorage
    const data = sessionStorage.getItem('pendingDonation');
    if (!data) {
        window.location.href = 'index.html';
        return;
    }

    donationData = JSON.parse(data);
    displaySummary();
    
    if (donationData.method === 'uang') {
        paymentMethodSection.style.display = 'block';
        attachPaymentMethodListeners();
    } else {
        shippingSection.style.display = 'block';
        populateShippingForm();
    }

    confirmBtn.addEventListener('click', handleConfirmation);
}

// Display donation summary
function displaySummary() {
    const html = `
        <div style="background-color: var(--bg-light); padding: 1.5rem; border-radius: 0.5rem;">
            <div style="display: grid; gap: 0.75rem;">
                <div class="flex-between">
                    <span style="color: var(--text-light);">Panti:</span>
                    <strong>${donationData.pantiName}</strong>
                </div>
                <div class="flex-between">
                    <span style="color: var(--text-light);">Item:</span>
                    <strong>${donationData.itemName}</strong>
                </div>
                <div class="flex-between">
                    <span style="color: var(--text-light);">Jumlah:</span>
                    <strong>${donationData.amount} ${donationData.unit}</strong>
                </div>
                <div class="flex-between">
                    <span style="color: var(--text-light);">Metode:</span>
                    <span class="badge ${donationData.method === 'uang' ? 'badge-info' : 'badge-success'}">
                        ${donationData.method === 'uang' ? 'Donasi Uang' : 'Donasi Barang'}
                    </span>
                </div>
                ${donationData.method === 'uang' ? `
                    <div class="flex-between">
                        <span style="color: var(--text-light);">Harga per ${donationData.unit}:</span>
                        <strong>Rp ${donationData.pricePerUnit.toLocaleString('id-ID')}</strong>
                    </div>
                    <hr style="border: none; border-top: 1px solid var(--border-color);">
                    <div class="flex-between" style="font-size: 1.25rem;">
                        <span style="color: var(--text-light);">Total Pembayaran:</span>
                        <strong style="color: var(--primary-color);">Rp ${donationData.totalPayment.toLocaleString('id-ID')}</strong>
                    </div>
                ` : ''}
                ${donationData.notes ? `
                    <hr style="border: none; border-top: 1px solid var(--border-color);">
                    <div>
                        <span style="color: var(--text-light);">Catatan:</span>
                        <p style="margin: 0.5rem 0 0 0;">${donationData.notes}</p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    donationSummary.innerHTML = html;
}

// Populate shipping form with user data
function populateShippingForm() {
    const user = getCurrentUser();
    document.getElementById('senderName').value = user.name;
    document.getElementById('senderPhone').value = user.phone;
    document.getElementById('senderAddress').value = user.address;
}

// Attach payment method listeners
function attachPaymentMethodListeners() {
    paymentMethodRadios.forEach(radio => {
        radio.addEventListener('change', showPaymentDetails);
    });
    showPaymentDetails(); // Show initial payment details
}

// Show payment details based on selected method
function showPaymentDetails() {
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    paymentDetails.style.display = 'block';

    let html = '';
    switch(selectedMethod) {
        case 'qris':
            html = `
                <div class="text-center">
                    <h3 style="margin-bottom: 1rem;">Scan QR Code</h3>
                    <div style="background-color: white; padding: 1rem; border-radius: 0.5rem; display: inline-block;">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=CareConnect-${Date.now()}" alt="QR Code" style="width: 200px; height: 200px;">
                    </div>
                    <p style="margin-top: 1rem; color: var(--text-light);">
                        Scan kode QR di atas dengan aplikasi pembayaran Anda
                    </p>
                </div>
            `;
            break;
        case 'bank':
            html = `
                <h3 style="margin-bottom: 1rem;">Transfer ke Rekening</h3>
                <div style="background-color: white; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;">
                    <p><strong>Bank BCA</strong></p>
                    <p style="font-size: 1.25rem; font-weight: bold; color: var(--primary-color);">1234567890</p>
                    <p>a.n. Yayasan CareConnect Indonesia</p>
                </div>
                <div class="alert alert-warning">
                    ⚠️ Setelah transfer, mohon upload bukti transfer ke halaman tracking donasi
                </div>
            `;
            break;
        case 'ewallet':
            html = `
                <h3 style="margin-bottom: 1rem;">Pilih E-Wallet</h3>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                    <button class="btn btn-outline">
                        <div>GoPay</div>
                        <div style="font-size: 0.875rem;">081234567890</div>
                    </button>
                    <button class="btn btn-outline">
                        <div>OVO</div>
                        <div style="font-size: 0.875rem;">081234567890</div>
                    </button>
                    <button class="btn btn-outline">
                        <div>Dana</div>
                        <div style="font-size: 0.875rem;">081234567890</div>
                    </button>
                    <button class="btn btn-outline">
                        <div>ShopeePay</div>
                        <div style="font-size: 0.875rem;">081234567890</div>
                    </button>
                </div>
            `;
            break;
    }
    paymentDetails.innerHTML = html;
}

// Handle confirmation
function handleConfirmation() {
    // Validate shipping form if item donation
    if (donationData.method === 'barang') {
        const form = document.getElementById('shippingForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Add shipping info to donation data
        donationData.shippingInfo = {
            name: document.getElementById('senderName').value,
            phone: document.getElementById('senderPhone').value,
            address: document.getElementById('senderAddress').value
        };
    } else {
        // Add payment method to donation data
        donationData.paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    }

    // Add donation to database
    const donationId = addDonation(donationData);
    
    // Save data
    saveData();

    // Clear pending donation
    sessionStorage.removeItem('pendingDonation');

    // Show success message and redirect
    alert('✓ Donasi berhasil dikonfirmasi!\n\nTerima kasih atas kebaikan Anda. Anda dapat melacak status donasi di halaman Tracking Donasi.');
    
    window.location.href = `tracking.html?id=${donationId}`;
}

// Check authentication
if (!requireLogin() || isAdmin()) {
    if (isAdmin()) window.location.href = 'panti-dashboard.html';
    if (!isLoggedIn()) window.location.href = 'login.html';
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
