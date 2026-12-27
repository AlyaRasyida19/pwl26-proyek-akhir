// Alur utama: daftar, ajukan, setujui, serahkan, kembalikan, konfirmasi
import { test, expect } from '@playwright/test';

const masuk = async (page, email, password) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Masuk' }).click();
};

test('peminjaman dari pengajuan sampai selesai', async ({ browser }) => {
    const email = `uji${Date.now()}@gmail.com`;
    const nama = `Uji ${Date.now()}`;

    // Dua jendela terpisah: satu untuk peminjam, satu untuk admin
    const peminjam = await (await browser.newContext()).newPage();
    const admin = await (await browser.newContext()).newPage();
    peminjam.on('dialog', (dialog) => dialog.accept());

    await peminjam.goto('/registrasi');
    await peminjam.getByLabel('Nama lengkap').fill(nama);
    await peminjam.getByLabel('Email').fill(email);
    await peminjam.getByLabel('Password', { exact: true }).fill('rahasia123');
    await peminjam.getByLabel('Ulangi password').fill('rahasia123');
    await peminjam.getByRole('button', { name: 'Daftar' }).click();
    await expect(peminjam.getByText('Akun berhasil dibuat')).toBeVisible();
    await masuk(peminjam, email, 'rahasia123');
    await expect(peminjam.getByRole('heading', { name: `Halo, ${nama}` })).toBeVisible();

    // Mengajukan dua jenis barang sekaligus
    await peminjam.goto('/pinjam');
    await peminjam.locator('.baris-barang select').first().selectOption({ index: 1 });
    await peminjam.getByRole('button', { name: 'Tambah barang lain' }).click();
    await peminjam.locator('.baris-barang select').nth(1).selectOption({ index: 2 });
    await peminjam.getByLabel('Rencana kembali').fill('2035-01-01');
    await peminjam.getByLabel('Tujuan peminjaman').fill('Praktikum jaringan');
    await peminjam.getByRole('button', { name: 'Kirim pengajuan' }).click();
    await expect(peminjam.getByText('Menunggu persetujuan')).toBeVisible();

    // Admin menyetujui dan menyerahkan barang
    await masuk(admin, 'admin@sipra.com', 'admin123');
    await expect(admin.getByRole('heading', { name: 'Dashboard admin' })).toBeVisible();
    await admin.goto('/admin/pengajuan');
    await admin.getByRole('row', { name: nama }).getByRole('button', { name: 'Setujui' }).click();
    await expect(admin.getByText('Pengajuan disetujui dan stok sudah dikurangi')).toBeVisible();
    await admin.getByLabel('Tampilkan status').selectOption('DISETUJUI');
    await admin.getByRole('row', { name: nama }).getByRole('button', { name: 'Barang diserahkan' }).click();
    await expect(admin.getByText('Barang sudah diserahkan ke peminjam')).toBeVisible();

    // Peminjam mengembalikan, admin mengonfirmasi
    await peminjam.reload();
    await peminjam.getByRole('button', { name: 'Ajukan pengembalian' }).click();
    await expect(peminjam.getByText('Menunggu pemeriksaan')).toBeVisible();
    await admin.goto('/admin/pengembalian');
    await admin.getByRole('listitem').filter({ hasText: nama }).getByRole('button', { name: 'Periksa barang' }).click();
    await admin.getByRole('button', { name: 'Konfirmasi pengembalian' }).click();
    await expect(admin.getByText('Pengembalian dikonfirmasi dan stok diperbarui')).toBeVisible();

    await peminjam.reload();
    await expect(peminjam.locator('.badge')).toHaveText('Selesai');
});
