// Mengisi data awal. Aman dijalankan berulang karena memakai upsert:
// data yang sudah ada tidak diubah, data yang belum ada akan dibuat.
require('dotenv').config();

const bcrypt = require('bcrypt');
const prisma = require('../src/config/prisma');

const pengguna = [
    { nama: 'Admin Laboratorium', email: 'admin@sipra.com', password: 'admin123', role: 'ADMIN' },
    { nama: 'Mahasiswa Contoh', email: 'peminjam@sipra.com', password: 'peminjam123', role: 'PEMINJAM' }
];

const barang = [
    { kategori: 'Perangkat Jaringan', nama: 'Router MikroTik hAP', kodeBarang: 'NET-001', stok: 8, deskripsi: 'Router untuk praktikum routing dan firewall' },
    { kategori: 'Perangkat Jaringan', nama: 'Switch 8 Port', kodeBarang: 'NET-002', stok: 6, deskripsi: 'Switch untuk praktikum jaringan lokal' },
    { kategori: 'Kabel dan Alat', nama: 'Tang Crimping RJ45', kodeBarang: 'ALT-001', stok: 10, deskripsi: 'Alat untuk memasang konektor RJ45' },
    { kategori: 'Kabel dan Alat', nama: 'LAN Tester', kodeBarang: 'ALT-002', stok: 5, deskripsi: 'Alat untuk memeriksa sambungan kabel LAN' },
    { kategori: 'Kabel dan Alat', nama: 'Kabel HDMI 3 Meter', kodeBarang: 'ALT-003', stok: 7, deskripsi: 'Kabel untuk proyektor dan monitor' },
    { kategori: 'IoT', nama: 'ESP32 DevKit', kodeBarang: 'IOT-001', stok: 12, deskripsi: 'Papan mikrokontroler dengan WiFi dan Bluetooth' },
    { kategori: 'IoT', nama: 'Sensor DHT22', kodeBarang: 'IOT-002', stok: 2, deskripsi: 'Sensor suhu dan kelembapan' },
    { kategori: 'Presentasi', nama: 'Proyektor', kodeBarang: 'PRS-001', stok: 1, deskripsi: 'Proyektor untuk ruang kelas' }
];

const main = async () => {
    for (const data of pengguna) {
        const password = await bcrypt.hash(data.password, 10);

        await prisma.user.upsert({
            where: { email: data.email },
            update: {},
            create: { ...data, password: password }
        });
    }

    for (const data of barang) {
        const { kategori, ...isi } = data;

        const category = await prisma.category.upsert({
            where: { nama: kategori },
            update: {},
            create: { nama: kategori }
        });

        await prisma.item.upsert({
            where: { kodeBarang: isi.kodeBarang },
            update: {},
            create: { ...isi, categoryId: category.id }
        });
    }

    console.log('Data awal berhasil dibuat');
};

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
