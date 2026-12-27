// Uji regresi keamanan: membutuhkan database yang sudah diisi seed
require('dotenv').config();

const test = require('node:test');
const assert = require('node:assert');
const app = require('../server');
const prisma = require('../src/config/prisma');

let server;
let alamat;

// Mengirim permintaan ke API
const kirim = async (method, path, token, body) => {
    const res = await fetch(alamat + path, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            Authorization: token ? `Bearer ${token}` : ''
        },
        body: body ? JSON.stringify(body) : undefined
    });
    return { status: res.status, body: await res.json() };
};

const login = async (email, password) => {
    const hasil = await kirim('POST', '/auth/login', null, { email, password });
    return hasil.body.data.token;
};

test.before(async () => {
    await new Promise((selesai) => { server = app.listen(0, selesai); });
    alamat = `http://localhost:${server.address().port}`;
});

test.after(async () => {
    server.close();
    await prisma.$disconnect();
});

test('tanpa token ditolak (401)', async () => {
    assert.equal((await kirim('GET', '/items')).status, 401);
});

test('token palsu ditolak (401)', async () => {
    assert.equal((await kirim('GET', '/items', 'token.palsu.sekali')).status, 401);
});

test('peminjam tidak bisa membuka endpoint admin (403)', async () => {
    const token = await login('peminjam@sipra.com', 'peminjam123');
    assert.equal((await kirim('GET', '/users', token)).status, 403);
    assert.equal((await kirim('GET', '/borrowings', token)).status, 403);
    assert.equal((await kirim('POST', '/categories', token, { nama: 'Coba' })).status, 403);
});

test('registrasi tidak bisa memilih role ADMIN (400)', async () => {
    const hasil = await kirim('POST', '/auth/register', null, {
        nama: 'Penyusup', email: 'penyusup@gmail.com', password: 'rahasia123', role: 'ADMIN'
    });
    assert.equal(hasil.status, 400);
});

test('data pengguna tidak memuat password', async () => {
    const token = await login('admin@sipra.com', 'admin123');
    const hasil = await kirim('GET', '/users', token);
    assert.equal(hasil.status, 200);
    assert.equal(JSON.stringify(hasil.body).includes('password'), false);
});
