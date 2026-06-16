// Donation Page JavaScript

// Get parameters from URL
const urlParams = new URLSearchParams(window.location.search);
const pantiId = urlParams.get('pantiId');
const needId = urlParams.get('needId');

let panti, need;

// DOM Elements
const itemInfo = document.getElementById('itemInfo');
const donationForm = document.getElementById('donationForm');
const methodRadios = document.querySelectorAll('input[name="method"]');
const amountInput = document.getElementById('amount');
const pricePerUnitInput = document.getElementById('pricePerUnit');
const priceSection = document.getElementById('priceSection');
const totalPaymentSpan = document.getElementById('totalPayment');
const unitLabels = document.querySelectorAll('#unitLabel, #unitLabel2');
const maxAmountSpan = document.getElementById('maxAmount');
const notesInput = document.getElementById('notes');

// Initialize page
function init() {
    if (!pantiId || !needId) {
        window.location.href = 'index.html';
        return;
    }

    panti = getPantiById(pantiId);
    need = getNeedById(pantiId, needId);

    if (!panti || !need) {
        window.location.href = 'index.html';
        return;
    }

    displayItemInfo();
    attachEventListeners();
    updateUnitLabels();
}

// Display item information
function displayItemInfo() {
    const progress = calculateProgress(need.received, need.needed);
    const remaining = need.needed - need.received;
    const urgencyBadge = getUrgencyColor(need.urgency);
    const urgencyText = getUrgencyText(need.urgency);

    itemInfo.innerHTML = `
        <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">${need.name}</h3>
        <p style="margin-bottom: 0.5rem;"><strong>🏠 Panti:</strong> ${panti.name}</p>
        <p style="margin-bottom: 0.5rem;"><strong>📍 Lokasi:</strong> ${panti.location}</p>
        <p style="margin-bottom: 0.5rem;"><strong>📦 Kategori:</strong> ${need.category}</p>
        <p style="margin-bottom: 1rem;">
            <strong>⚡ Urgensi:</strong> 
            <span class="badge badge-${urgencyBadge}">${urgencyText}</span>
        </p>
        
        <div style="background-color: var(--bg-light); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;">
            <p style="margin-bottom: 0.5rem;"><strong>Dibutuhkan:</strong> ${need.needed} ${need.unit}</p>
            <p style="margin-bottom: 0.5rem;"><strong>Terkumpul:</strong> ${need.received} ${need.unit}</p>
            <p style="margin-bottom: 1rem;"><strong>Kekurangan:</strong> ${remaining} ${need.unit}</p>
            
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <div style="text-align: right; margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-light);">
                ${progress}% terpenuhi
            </div>
        </div>
    `;

    maxAmountSpan.textContent = `Maksimal: ${remaining} ${need.unit}`;
    amountInput.max = remaining;
}

// Update unit labels
function updateUnitLabels() {
    unitLabels.forEach(label => {
        label.textContent = need.unit;
    });
}

// Calculate total payment
function calculateTotal() {
    const amount = parseInt(amountInput.value) || 0;
    const pricePerUnit = parseInt(pricePerUnitInput.value) || 0;
    const total = amount * pricePerUnit;
    totalPaymentSpan.textContent = total.toLocaleString('id-ID');
}

// Attach event listeners
function attachEventListeners() {
    // Method change
    methodRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'uang') {
                priceSection.style.display = 'block';
                calculateTotal();
            } else {
                priceSection.style.display = 'none';
            }
        });
    });

    // Amount and price change
    amountInput.addEventListener('input', calculateTotal);
    pricePerUnitInput.addEventListener('input', calculateTotal);

    // Form submit
    donationForm.addEventListener('submit', handleSubmit);
}

// Handle form submission
function handleSubmit(e) {
    e.preventDefault();

    const method = document.querySelector('input[name="method"]:checked').value;
    const amount = parseInt(amountInput.value);
    const remaining = need.needed - need.received;

    // Validation
    if (amount <= 0) {
        alert('Jumlah donasi harus lebih dari 0');
        return;
    }

    if (amount > remaining) {
        alert(`Jumlah donasi melebihi kebutuhan. Maksimal: ${remaining} ${need.unit}`);
        return;
    }

    // Prepare donation data
    const donationData = {
        pantiId: parseInt(pantiId),
        pantiName: panti.name,
        itemId: need.id,
        itemName: need.name,
        amount: amount,
        unit: need.unit,
        method: method,
        notes: notesInput.value
    };

    if (method === 'uang') {
        const pricePerUnit = parseInt(pricePerUnitInput.value);
        donationData.pricePerUnit = pricePerUnit;
        donationData.totalPayment = amount * pricePerUnit;
    }

    // Save to sessionStorage and redirect to payment
    sessionStorage.setItem('pendingDonation', JSON.stringify(donationData));
    window.location.href = 'payment.html';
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
