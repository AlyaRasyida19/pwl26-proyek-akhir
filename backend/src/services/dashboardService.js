const prisma = require('../config/prisma');

// Menghitung jumlah peminjaman untuk setiap status.
// Jika userId diisi, yang dihitung hanya milik pengguna itu.
const hitungStatus = async (userId) => {
    const kelompok = await prisma.borrowing.groupBy({
        by: ['status'],
        where: { userId: userId },
        _count: { id: true }
    });

    // Semua status dimulai dari 0
    const hasil = {
        MENUNGGU: 0,
        DISETUJUI: 0,
        DITOLAK: 0,
        DIPINJAM: 0,
        MENUNGGU_PENGEMBALIAN: 0,
        SELESAI: 0
    };

    for (const data of kelompok) {
        hasil[data.status] = data._count.id;
    }

    return hasil;
};

// Ringkasan untuk halaman dashboard
const getDashboard = async (user) => {
    if (user.role !== 'ADMIN') {
        return { status: await hitungStatus(user.id) };
    }

    return {
        status: await hitungStatus(),
        totalBarang: await prisma.item.count(),
        totalKategori: await prisma.category.count(),
        totalPeminjam: await prisma.user.count({ where: { role: 'PEMINJAM' } }),
        // Barang yang stoknya tinggal 2 atau kurang
        stokMenipis: await prisma.item.findMany({
            where: { stok: { lte: 2 } },
            orderBy: { stok: 'asc' },
            take: 5
        })
    };
};

module.exports = {
    getDashboard
};
