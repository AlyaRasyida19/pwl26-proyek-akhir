const {
    getAllBorrowings,
    getMyBorrowings,
    getBorrowingById,
    createBorrowing,
    approveBorrowing,
    rejectBorrowing,
    handOverBorrowing,
    requestReturn
} = require('../services/borrowingService');

// Menampilkan semua peminjaman (admin)
const getBorrowings = async (req, res, next) => {
    try {
        const data = await getAllBorrowings();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data peminjaman',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

// Menampilkan peminjaman milik pengguna yang login
const getOwnBorrowings = async (req, res, next) => {
    try {
        const data = await getMyBorrowings(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil riwayat peminjaman',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

// Menampilkan rincian satu peminjaman
const getBorrowing = async (req, res, next) => {
    try {
        const data = await getBorrowingById(req.params.id, req.user);

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil rincian peminjaman',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

// Membuat pengajuan peminjaman
const addBorrowing = async (req, res, next) => {
    try {
        const data = await createBorrowing(req.user.id, req.body);

        res.status(201).json({
            success: true,
            message: 'Pengajuan peminjaman berhasil dikirim',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

// Menyetujui pengajuan
const approve = async (req, res, next) => {
    try {
        const data = await approveBorrowing(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Pengajuan disetujui dan stok sudah dikurangi',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

// Menolak pengajuan
const reject = async (req, res, next) => {
    try {
        await rejectBorrowing(req.params.id, req.body.alasanPenolakan);

        res.status(200).json({
            success: true,
            message: 'Pengajuan ditolak'
        });
    } catch (error) {
        next(error);
    }
};

// Mencatat bahwa barang sudah diserahkan
const handOver = async (req, res, next) => {
    try {
        await handOverBorrowing(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Barang sudah diserahkan ke peminjam'
        });
    } catch (error) {
        next(error);
    }
};

// Peminjam mengajukan pengembalian
const askReturn = async (req, res, next) => {
    try {
        await requestReturn(req.params.id, req.user);

        res.status(200).json({
            success: true,
            message: 'Pengembalian diajukan, menunggu pemeriksaan admin'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getBorrowings,
    getOwnBorrowings,
    getBorrowing,
    addBorrowing,
    approve,
    reject,
    handOver,
    askReturn
};
