// Pengujian unit: memeriksa aturan validasi dan role tanpa database
const test = require('node:test');
const assert = require('node:assert');

const { borrowingSchema } = require('../src/validators/borrowingValidator');
const { registerSchema } = require('../src/validators/authValidator');
const authorize = require('../src/middlewares/roleMiddleware');

const pengajuan = {
    tanggalPinjam: '2030-01-10',
    tanggalKembali: '2030-01-12',
    tujuan: 'Praktikum jaringan',
    items: [{ itemId: 1, jumlah: 2 }]
};

test('pengajuan yang benar diterima', () => {
    const { error } = borrowingSchema.validate(pengajuan);
    assert.equal(error, undefined);
});

test('tanggal kembali sebelum tanggal pinjam ditolak', () => {
    const { error } = borrowingSchema.validate({ ...pengajuan, tanggalKembali: '2030-01-09' });
    assert.match(error.message, /tidak boleh sebelum tanggal pinjam/);
});

test('pengajuan tanpa barang ditolak', () => {
    const { error } = borrowingSchema.validate({ ...pengajuan, items: [] });
    assert.match(error.message, /minimal satu barang/);
});

test('password kurang dari 8 karakter ditolak', () => {
    const { error } = registerSchema.validate({ nama: 'Budi', email: 'budi@gmail.com', password: '123' });
    assert.match(error.message, /minimal 8 karakter/);
});

test('peminjam tidak lolos pemeriksaan khusus admin', () => {
    let hasil;
    authorize('ADMIN')({ user: { role: 'PEMINJAM' } }, {}, (error) => { hasil = error; });
    assert.equal(hasil.statusCode, 403);
});
