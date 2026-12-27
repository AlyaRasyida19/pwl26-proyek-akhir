const prisma = require('../config/prisma');

// Data tambahan yang ikut diambil bersama peminjaman
const includeLengkap = {
    user: {
        select: { id: true, nama: true, email: true }
    },
    details: {
        include: { item: true }
    },
    returns: true
};

// Membuat error dengan kode status tertentu
const buatError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

// Tanggal hari ini di Lombok (WITA), contoh hasil: 2026-12-24
const tanggalHariIni = () => {
    return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Makassar' });
};

// Membuat kode unik, contoh hasil: PJM-20261224-K7QX
const buatKode = () => {
    const tanggal = tanggalHariIni().replaceAll('-', '');
    const acak = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
    return `PJM-${tanggal}-${acak}`;
};

// Mengambil semua peminjaman (untuk admin)
const getAllBorrowings = async () => {
    return await prisma.borrowing.findMany({
        include: includeLengkap,
        orderBy: { id: 'desc' }
    });
};

// Mengambil peminjaman milik satu pengguna
const getMyBorrowings = async (userId) => {
    return await prisma.borrowing.findMany({
        where: { userId: userId },
        include: includeLengkap,
        orderBy: { id: 'desc' }
    });
};

// Mengambil satu peminjaman, hanya boleh dilihat pemiliknya atau admin
const getBorrowingById = async (id, user) => {
    const borrowing = await prisma.borrowing.findUnique({
        where: { id: Number(id) },
        include: includeLengkap
    });

    if (!borrowing) {
        throw buatError('Data peminjaman tidak ditemukan', 404);
    }

    if (user.role !== 'ADMIN' && borrowing.userId !== user.id) {
        throw buatError('Anda tidak memiliki hak akses', 403);
    }

    return borrowing;
};

// Membuat pengajuan peminjaman baru
const createBorrowing = async (userId, data) => {
    // Tanggal pinjam tidak boleh sebelum hari ini
    if (data.tanggalPinjam < new Date(tanggalHariIni())) {
        throw buatError('Tanggal pinjam tidak boleh sebelum hari ini', 400);
    }

    // Memeriksa setiap barang yang dipilih
    for (const pilihan of data.items) {
        const item = await prisma.item.findUnique({
            where: { id: pilihan.itemId }
        });

        if (!item) {
            throw buatError('Barang yang dipilih tidak ditemukan', 404);
        }

        if (item.kondisi !== 'Baik') {
            throw buatError(`${item.nama} sedang perlu perbaikan`, 409);
        }

        if (item.stok < pilihan.jumlah) {
            throw buatError(`Stok ${item.nama} hanya tersisa ${item.stok}`, 409);
        }
    }

    // Menyimpan peminjaman sekaligus rincian barangnya
    return await prisma.borrowing.create({
        data: {
            kodePeminjaman: buatKode(),
            tanggalPinjam: data.tanggalPinjam,
            tanggalKembali: data.tanggalKembali,
            tujuan: data.tujuan,
            userId: userId,
            details: {
                create: data.items
            }
        },
        include: includeLengkap
    });
};

// Mengubah status, hanya berhasil jika status saat ini sesuai urutan.
// "db" bisa berupa prisma biasa atau tx (prisma di dalam transaksi).
const ubahStatus = async (db, id, statusAsal, dataBaru) => {
    const hasil = await db.borrowing.updateMany({
        where: { id: Number(id), status: statusAsal },
        data: dataBaru
    });

    if (hasil.count === 0) {
        throw buatError(`Peminjaman tidak ditemukan atau statusnya bukan ${statusAsal}`, 409);
    }
};

// Menyetujui pengajuan: status berubah DAN stok berkurang.
// Jika salah satu langkah gagal, semua perubahan dibatalkan (transaksi).
const approveBorrowing = async (id) => {
    return await prisma.$transaction(async (tx) => {
        await ubahStatus(tx, id, 'MENUNGGU', { status: 'DISETUJUI' });

        const details = await tx.borrowingDetail.findMany({
            where: { borrowingId: Number(id) },
            include: { item: true },
            orderBy: { itemId: 'asc' }
        });

        for (const detail of details) {
            // Stok hanya dikurangi jika jumlahnya masih cukup
            const hasil = await tx.item.updateMany({
                where: { id: detail.itemId, stok: { gte: detail.jumlah } },
                data: { stok: { decrement: detail.jumlah } }
            });

            if (hasil.count === 0) {
                throw buatError(`Stok ${detail.item.nama} tidak mencukupi`, 409);
            }
        }

        return await tx.borrowing.findUnique({
            where: { id: Number(id) },
            include: includeLengkap
        });
    });
};

// Menolak pengajuan disertai alasan
const rejectBorrowing = async (id, alasanPenolakan) => {
    await ubahStatus(prisma, id, 'MENUNGGU', {
        status: 'DITOLAK',
        alasanPenolakan: alasanPenolakan
    });
};

// Barang sudah diserahkan ke peminjam
const handOverBorrowing = async (id) => {
    await ubahStatus(prisma, id, 'DISETUJUI', { status: 'DIPINJAM' });
};

// Peminjam mengajukan pengembalian barang miliknya
const requestReturn = async (id, user) => {
    // Memastikan peminjaman ini memang milik pengguna yang login
    await getBorrowingById(id, user);
    await ubahStatus(prisma, id, 'DIPINJAM', { status: 'MENUNGGU_PENGEMBALIAN' });
};

module.exports = {
    getAllBorrowings,
    getMyBorrowings,
    getBorrowingById,
    createBorrowing,
    approveBorrowing,
    rejectBorrowing,
    handOverBorrowing,
    requestReturn
};
