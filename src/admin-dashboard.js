// Admin Dashboard JavaScript

// Check admin access
if (!requireAdmin()) {
    throw new Error('Access denied');
}

const addPantiBtn = document.getElementById('addPantiBtn');
const pantiModal = document.getElementById('pantiModal');
const pantiForm = document.getElementById('pantiForm');
const modalTitle = document.getElementById('modalTitle');
const pantiList = document.getElementById('pantiList');
const usersList = document.getElementById('usersList');

let isEditMode = false;
let currentEditId = null;

// Initialize
init();

function init() {
    updateStats();
    renderPantiList();
    renderUsersList();
    attachEventListeners();
}

function attachEventListeners() {
    addPantiBtn.addEventListener('click', openAddPantiModal);
    pantiForm.addEventListener('submit', handlePantiSubmit);
}

function updateStats() {
    document.getElementById('totalPanti').textContent = CareConnectData.panti.length;
    
    let totalNeeds = 0;
    CareConnectData.panti.forEach(panti => {
        totalNeeds += panti.needs.length;
    });
    document.getElementById('totalNeeds').textContent = totalNeeds;
    
    document.getElementById('totalDonations').textContent = CareConnectData.donations.length;
    
    const pantiUsers = CareConnectData.users.filter(u => u.role === 'panti');
    document.getElementById('totalPantiUsers').textContent = pantiUsers.length;
}

function renderPantiList() {
    if (CareConnectData.panti.length === 0) {
        pantiList.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">Belum ada panti terdaftar</p>';
        return;
    }

    pantiList.innerHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>Nama Panti</th>
                    <th>Lokasi</th>
                    <th>Telepon</th>
                    <th>Kebutuhan</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                ${CareConnectData.panti.map(panti => `
                    <tr>
                        <td>
                            <strong>${panti.name}</strong><br>
                            <small style="color: var(--text-light);">${panti.description.substring(0, 60)}...</small>
                        </td>
                        <td>${panti.location}</td>
                        <td>${panti.phone}</td>
                        <td>
                            <span class="badge badge-info">${panti.needs.length} item</span>
                        </td>
                        <td>
                            <div class="flex gap-1">
                                <button onclick="editPanti(${panti.id})" class="btn btn-sm btn-outline">Edit</button>
                                <button onclick="deletePanti(${panti.id})" class="btn btn-sm btn-danger">Hapus</button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function renderUsersList() {
    const pantiUsers = CareConnectData.users.filter(u => u.role === 'panti');
    
    if (pantiUsers.length === 0) {
        usersList.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">Belum ada user panti terdaftar</p>';
        return;
    }

    usersList.innerHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>Username</th>
                    <th>Nama</th>
                    <th>Panti</th>
                    <th>Email</th>
                    <th>Telepon</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                ${pantiUsers.map(user => {
                    const panti = getPantiById(user.pantiId);
                    return `
                        <tr>
                            <td><code>${user.username}</code></td>
                            <td>${user.name}</td>
                            <td>${panti ? panti.name : '-'}</td>
                            <td>${user.email}</td>
                            <td>${user.phone}</td>
                            <td>
                                <button onclick="resetPassword(${user.id})" class="btn btn-sm btn-outline">Reset Password</button>
                            </td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

function openAddPantiModal() {
    isEditMode = false;
    currentEditId = null;
    modalTitle.textContent = 'Tambah Panti Baru';
    pantiForm.reset();
    pantiModal.style.display = 'flex';
}

function closePantiModal() {
    pantiModal.style.display = 'none';
    pantiForm.reset();
}

function editPanti(id) {
    const panti = getPantiById(id);
    if (!panti) return;

    isEditMode = true;
    currentEditId = id;
    modalTitle.textContent = 'Edit Panti';

    // Fill form
    document.getElementById('pantiName').value = panti.name;
    document.getElementById('pantiLocation').value = panti.location;
    document.getElementById('pantiAddress').value = panti.address;
    document.getElementById('pantiPhone').value = panti.phone;
    document.getElementById('pantiImage').value = panti.image || '';
    document.getElementById('pantiDescription').value = panti.description;

    // Fill user info if exists
    const pantiUser = CareConnectData.users.find(u => u.pantiId === id);
    if (pantiUser) {
        document.getElementById('pantiUsername').value = pantiUser.username;
        document.getElementById('pantiEmail').value = pantiUser.email;
        document.getElementById('pantiContactPhone').value = pantiUser.phone;
        document.getElementById('pantiPassword').removeAttribute('required');
    }

    pantiModal.style.display = 'flex';
}

function handlePantiSubmit(e) {
    e.preventDefault();

    const pantiData = {
        name: document.getElementById('pantiName').value.trim(),
        location: document.getElementById('pantiLocation').value,
        address: document.getElementById('pantiAddress').value.trim(),
        phone: document.getElementById('pantiPhone').value.trim(),
        image: document.getElementById('pantiImage').value.trim() || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400',
        description: document.getElementById('pantiDescription').value.trim(),
    };

    const userData = {
        username: document.getElementById('pantiUsername').value.trim(),
        email: document.getElementById('pantiEmail').value.trim(),
        phone: document.getElementById('pantiContactPhone').value.trim(),
    };

    const password = document.getElementById('pantiPassword').value;

    if (isEditMode) {
        // Update existing panti
        const panti = getPantiById(currentEditId);
        Object.assign(panti, pantiData);

        // Update user if exists
        const pantiUser = CareConnectData.users.find(u => u.pantiId === currentEditId);
        if (pantiUser) {
            pantiUser.username = userData.username;
            pantiUser.email = userData.email;
            pantiUser.phone = userData.phone;
            pantiUser.name = pantiData.name;
            if (password) {
                pantiUser.password = password;
            }
        }

        alert('✅ Panti berhasil diupdate!');
    } else {
        // Add new panti
        const newPantiId = Math.max(...CareConnectData.panti.map(p => p.id), 0) + 1;
        const newPanti = {
            id: newPantiId,
            ...pantiData,
            needs: []
        };
        CareConnectData.panti.push(newPanti);

        // Create user for panti
        const newUserId = Math.max(...CareConnectData.users.map(u => u.id), 0) + 1;
        const newUser = {
            id: newUserId,
            username: userData.username,
            password: password,
            role: 'panti',
            pantiId: newPantiId,
            name: pantiData.name,
            email: userData.email,
            phone: userData.phone,
            address: pantiData.location
        };
        CareConnectData.users.push(newUser);

        alert('✅ Panti baru berhasil ditambahkan!\n\nUsername: ' + userData.username + '\nPassword: ' + password);
    }

    saveData();
    closePantiModal();
    init();
}

function deletePanti(id) {
    const panti = getPantiById(id);
    if (!panti) return;

    if (!confirm(`Yakin ingin menghapus ${panti.name}?\n\nSemua kebutuhan dan user panti ini akan dihapus.`)) {
        return;
    }

    // Remove panti
    const pantiIndex = CareConnectData.panti.findIndex(p => p.id === id);
    if (pantiIndex !== -1) {
        CareConnectData.panti.splice(pantiIndex, 1);
    }

    // Remove associated user
    const userIndex = CareConnectData.users.findIndex(u => u.pantiId === id);
    if (userIndex !== -1) {
        CareConnectData.users.splice(userIndex, 1);
    }

    saveData();
    alert('✅ Panti berhasil dihapus!');
    init();
}

function resetPassword(userId) {
    const user = CareConnectData.users.find(u => u.id === userId);
    if (!user) return;

    const newPassword = prompt('Masukkan password baru untuk ' + user.username + ':');
    if (!newPassword) return;

    if (newPassword.length < 6) {
        alert('Password minimal 6 karakter!');
        return;
    }

    user.password = newPassword;
    saveData();
    alert('✅ Password berhasil direset!\n\nUsername: ' + user.username + '\nPassword baru: ' + newPassword);
}

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target === pantiModal) {
        closePantiModal();
    }
});
