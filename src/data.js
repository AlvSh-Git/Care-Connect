// CareConnect - Data Storage & Management

const CareConnectData = {
    // User accounts
    users: [
        {
            id: 1,
            username: "admin",
            password: "admin123",
            role: "admin",
            name: "Admin",
            email: "admin@careconnect.id",
            phone: "08123456789",
            address: "Surabaya"
        },
        {
            id: 2,
            username: "customer",
            password: "customer123",
            role: "customer",
            name: "Ahmad Rizki",
            email: "ahmad.rizki@email.com",
            phone: "08123456789",
            address: "Surabaya"
        },
        {
            id: 3,
            username: "panti1",
            password: "panti123",
            role: "panti",
            pantiId: 1,
            name: "Panti Asuhan Mutiara Hati",
            email: "mutiara@panti.id",
            phone: "031-12345678",
            address: "Surabaya Timur"
        },
        {
            id: 4,
            username: "panti2",
            password: "panti123",
            role: "panti",
            pantiId: 2,
            name: "Panti Sosial Harapan Surabaya",
            email: "harapan@panti.id",
            phone: "031-87654321",
            address: "Surabaya Barat"
        }
    ],

    // Panti data (Surabaya only)
    panti: [
        {
            id: 1,
            name: "Panti Asuhan Mutiara Hati",
            location: "Surabaya Timur",
            address: "Jl. Diponegoro No. 123, Surabaya Timur",
            phone: "031-12345678",
            image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400",
            description: "Panti asuhan yang menampung 50 anak yatim piatu usia 5-17 tahun di Surabaya Timur",
            needs: [
                { id: 1, name: "Beras", category: "Pangan", needed: 100, received: 65, unit: "kg", urgency: "high", image: "asset/css/Gambar/beras.jpg" },
                { id: 2, name: "Susu Formula", category: "Pangan", needed: 50, received: 30, unit: "kotak", urgency: "high", image: "asset/css/Gambar/susu formula.jpg" },
                { id: 3, name: "Buku Tulis", category: "Alat Tulis", needed: 200, received: 150, unit: "buah", urgency: "medium", image: "asset/css/Gambar/buku tulis.jpeg" },
                { id: 4, name: "Pensil", category: "Alat Tulis", needed: 100, received: 80, unit: "buah", urgency: "low", image: "asset/css/Gambar/pensil.jpg" }
            ]
        },
        {
            id: 2,
            name: "Panti Sosial Harapan Surabaya",
            location: "Surabaya Barat",
            address: "Jl. Raya Darmo No. 456, Surabaya Barat",
            phone: "031-87654321",
            image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400",
            description: "Panti sosial untuk lansia dengan kapasitas 30 orang di kawasan Darmo Surabaya",
            needs: [
                { id: 5, name: "Selimut", category: "Sekunder", needed: 30, received: 20, unit: "buah", urgency: "high", image: "asset/css/Gambar/selimut.jpg" },
                { id: 6, name: "Obat-obatan", category: "Kebutuhan Primer", needed: 20, received: 5, unit: "paket", urgency: "high", image: "asset/css/Gambar/obat-obatan.jpg" },
                { id: 7, name: "Kursi Roda", category: "Sekunder", needed: 5, received: 2, unit: "buah", urgency: "medium", image: "asset/css/Gambar/kursi roda.jpeg" }
            ]
        },
        {
            id: 3,
            name: "Panti Asuhan Kasih Sayang",
            location: "Surabaya Selatan",
            address: "Jl. Ahmad Yani No. 789, Surabaya Selatan",
            phone: "031-11223344",
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400",
            description: "Panti asuhan dengan 40 anak usia 3-15 tahun di area Surabaya Selatan",
            needs: [
                { id: 8, name: "Minyak Goreng", category: "Pangan", needed: 50, received: 25, unit: "liter", urgency: "medium", image: "asset/css/Gambar/minyak goreng.jpg" },
                { id: 9, name: "Sepatu Sekolah", category: "Pakaian", needed: 40, received: 15, unit: "pasang", urgency: "high", image: "asset/css/Gambar/sepatu sekolah.jpg" },
                { id: 10, name: "Tas Sekolah", category: "Alat Tulis", needed: 40, received: 10, unit: "buah", urgency: "medium", image: "asset/css/Gambar/tas sekolah.jpeg" }
            ]
        },
        {
            id: 4,
            name: "Panti Asuhan Bina Mandiri",
            location: "Surabaya Utara",
            address: "Jl. Kenjeran No. 234, Surabaya Utara",
            phone: "031-99887766",
            image: "https://images.unsplash.com/photo-1560264280-88b68371db39?w=400",
            description: "Panti asuhan yang fokus pada pendidikan anak dengan 35 anak asuh",
            needs: [
                { id: 11, name: "Laptop Bekas", category: "Sekunder", needed: 10, received: 3, unit: "buah", urgency: "high", image: "asset/css/Gambar/laptop bekas.jpg" },
                { id: 12, name: "Meja Belajar", category: "Sekunder", needed: 20, received: 8, unit: "buah", urgency: "medium", image: "asset/css/Gambar/meja belajar.jpeg" },
                { id: 13, name: "Sabun Mandi", category: "Kebutuhan Primer", needed: 100, received: 45, unit: "buah", urgency: "low", image: "asset/css/Gambar/sabun mandi.jpg" }
            ]
        }
    ],

    // Donation history
    donations: [
        {
            id: 1001,
            donorName: "Ahmad Rizki",
            pantiId: 1,
            pantiName: "Panti Asuhan Kasih Bunda",
            itemId: 1,
            itemName: "Beras",
            amount: 10,
            unit: "kg",
            method: "barang",
            status: "diterima",
            date: "2025-11-20",
            trackingSteps: [
                { status: "diproses", date: "2025-11-20", completed: true },
                { status: "dikirim", date: "2025-11-21", completed: true },
                { status: "diterima", date: "2025-11-22", completed: true }
            ],
            photo: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400"
        },
        {
            id: 1002,
            donorName: "Ahmad Rizki",
            pantiId: 2,
            pantiName: "Panti Sosial Harapan",
            itemId: 5,
            itemName: "Selimut",
            amount: 5,
            unit: "buah",
            method: "uang",
            totalPayment: 250000,
            status: "dikirim",
            date: "2025-11-23",
            trackingSteps: [
                { status: "diproses", date: "2025-11-23", completed: true },
                { status: "dikirim", date: "2025-11-24", completed: true },
                { status: "diterima", date: null, completed: false }
            ]
        }
    ],

    // Categories
    categories: ["Semua", "Alat Tulis", "Pakaian", "Kebutuhan Primer", "Pangan", "Sekunder"],

    // Locations (Surabaya areas only)
    locations: ["Semua Lokasi", "Surabaya Timur", "Surabaya Barat", "Surabaya Selatan", "Surabaya Utara"],

    // Category icons/images mapping
    categoryImages: {
        "Pangan": "asset/css/Gambar/beras.jpg",
        "Alat Tulis": "asset/css/Gambar/pensil.jpg",
        "Pakaian": "asset/css/Gambar/sepatu sekolah.jpg",
        "Kebutuhan Primer": "asset/css/Gambar/sabun mandi.jpg",
        "Sekunder": "asset/css/Gambar/selimut.jpg"
    }
};

// Helper Functions
function getCurrentUser() {
    const userSession = sessionStorage.getItem('currentUser');
    if (userSession) {
        return JSON.parse(userSession);
    }
    return null;
}

function isLoggedIn() {
    return getCurrentUser() !== null;
}

function isAdmin() {
    const user = getCurrentUser();
    return user && user.role === 'admin';
}

function isPanti() {
    const user = getCurrentUser();
    return user && user.role === 'panti';
}

function isCustomer() {
    const user = getCurrentUser();
    return user && user.role === 'customer';
}

function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function requireLogin() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function requireAdmin() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return false;
    }
    if (!isAdmin()) {
        alert('⛔ Akses ditolak! Halaman ini hanya untuk Admin.');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

function requirePanti() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return false;
    }
    if (!isPanti()) {
        alert('⛔ Akses ditolak! Halaman ini hanya untuk Panti.');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

function requirePantiOrAdmin() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return false;
    }
    if (!isPanti() && !isAdmin()) {
        alert('⛔ Akses ditolak! Halaman ini hanya untuk Admin atau Panti.');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

function authenticateUser(username, password) {
    return CareConnectData.users.find(u => 
        u.username === username && u.password === password
    );
}

function getAllNeeds() {
    const allNeeds = [];
    CareConnectData.panti.forEach(panti => {
        panti.needs.forEach(need => {
            allNeeds.push({
                ...need,
                pantiId: panti.id,
                pantiName: panti.name,
                pantiLocation: panti.location
            });
        });
    });
    return allNeeds;
}

function getPantiById(id) {
    return CareConnectData.panti.find(p => p.id === parseInt(id));
}

function getNeedById(pantiId, needId) {
    const panti = getPantiById(pantiId);
    if (!panti) return null;
    return panti.needs.find(n => n.id === parseInt(needId));
}

function calculateProgress(received, needed) {
    return Math.min(Math.round((received / needed) * 100), 100);
}

function getUrgencyColor(urgency) {
    switch(urgency) {
        case 'high': return 'danger';
        case 'medium': return 'warning';
        case 'low': return 'info';
        default: return 'info';
    }
}

function getUrgencyText(urgency) {
    switch(urgency) {
        case 'high': return 'Mendesak';
        case 'medium': return 'Sedang';
        case 'low': return 'Rendah';
        default: return 'Rendah';
    }
}

function addDonation(donation) {
    const newId = Math.max(...CareConnectData.donations.map(d => d.id), 1000) + 1;
    const currentUser = getCurrentUser();
    const newDonation = {
        id: newId,
        donorName: currentUser ? currentUser.name : 'Anonymous',
        date: new Date().toISOString().split('T')[0],
        status: 'diproses',
        trackingSteps: [
            { status: 'diproses', date: new Date().toISOString().split('T')[0], completed: true },
            { status: 'dikirim', date: null, completed: false },
            { status: 'diterima', date: null, completed: false }
        ],
        ...donation
    };
    CareConnectData.donations.unshift(newDonation);
    
    // Update panti need received amount
    const panti = getPantiById(donation.pantiId);
    if (panti) {
        const need = panti.needs.find(n => n.id === donation.itemId);
        if (need) {
            need.received = Math.min(need.received + donation.amount, need.needed);
        }
    }
    
    return newId;
}

function getUserDonations() {
    return CareConnectData.donations;
}

function getDonationById(id) {
    return CareConnectData.donations.find(d => d.id === parseInt(id));
}

function addNeedToPanti(pantiId, needData) {
    const panti = getPantiById(pantiId);
    if (!panti) return null;
    
    const newNeedId = Math.max(...getAllNeeds().map(n => n.id), 0) + 1;
    const newNeed = {
        id: newNeedId,
        received: 0,
        ...needData
    };
    
    panti.needs.push(newNeed);
    saveData();
    return newNeedId;
}

function updateNeed(pantiId, needId, needData) {
    const panti = getPantiById(pantiId);
    if (!panti) return false;
    
    const need = panti.needs.find(n => n.id === parseInt(needId));
    if (!need) return false;
    
    Object.assign(need, needData);
    saveData();
    return true;
}

function deleteNeed(pantiId, needId) {
    const panti = getPantiById(pantiId);
    if (!panti) return false;
    
    const needIndex = panti.needs.findIndex(n => n.id === parseInt(needId));
    if (needIndex === -1) return false;
    
    panti.needs.splice(needIndex, 1);
    saveData();
    return true;
}

function getCurrentPantiData() {
    const user = getCurrentUser();
    if (!user || user.role !== 'panti') return null;
    return getPantiById(user.pantiId);
}

function getCategoryImage(category, needImage) {
    // Jika item memiliki gambar spesifik, gunakan itu
    if (needImage) {
        return needImage;
    }
    // Jika tidak, gunakan gambar kategori
    return CareConnectData.categoryImages[category] || 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=100&h=100&fit=crop';
}

// Save to localStorage
function saveData() {
    localStorage.setItem('careConnectData', JSON.stringify(CareConnectData));
}

// Load from localStorage
function loadData() {
    const saved = localStorage.getItem('careConnectData');
    const dataVersion = localStorage.getItem('careConnectDataVersion');
    const currentVersion = '2.0'; // Update version untuk memaksa refresh data
    
    if (saved && dataVersion === currentVersion) {
        const data = JSON.parse(saved);
        Object.assign(CareConnectData, data);
    } else {
        // Data lama atau tidak ada, gunakan data default dan simpan versi baru
        localStorage.setItem('careConnectDataVersion', currentVersion);
        saveData();
    }
}

// Initialize
loadData();
