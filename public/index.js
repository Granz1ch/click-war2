const API = 'http://localhost:3001/api';

function api(path, opts = {}) {
    const headers = { 'Content-Type': 'application/json', ...opts.headers };
    const token = localStorage.getItem('cw_token');
    if (token) headers['Authorization'] = 'Bearer ' + token;
    return fetch(API + path, { ...opts, headers }).then(r => r.json().catch(() => ({}))).catch(e => ({ error: e.message }));
}

function showLogin() {
    document.getElementById('register').style.display = 'none';
    document.getElementById('login').style.display = 'block';
}

function showRegister() {
    document.getElementById('login').style.display = 'none';
    document.getElementById('register').style.display = 'block';
}

async function register() {
    const u = document.getElementById('regUsername').value.trim();
    const e = document.getElementById('regEmail').value.trim();
    const p = document.getElementById('regPassword').value;
    if (!u || !e || !p) return alert('All fields required');
    const res = await api('/auth/register', { method: 'POST', body: JSON.stringify({ username: u, email: e, password: p }) });
    if (!res.error) {
        alert('Registered! You can now log in.');
        showLogin();
    } else alert(res.error);
}

async function login() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    if (!username || !password) return alert('Enter credentials');
    const res = await api('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
    if (res.token) {
        localStorage.setItem('cw_token', res.token);
        window.location.href = '/app.html';
    } else alert(res.error);
}

async function loadRooms() {
    const rooms = await api('/rooms');
    if (!rooms.error && Array.isArray(rooms)) {
        document.getElementById('roomsGrid').innerHTML = rooms.map(r => `
            <div class="card-glass">
                <h3>${r.name}</h3>
                <span class="tag-label">${r.tag}</span>
                <p class="meta">Clicks: ${r.total_clicks || 0} | Stars: ${r.stars || 0} | Owner: ${r.owner_name}</p>
            </div>
        `).join('');
    }
}

loadRooms();
