const {
    getAllReturns,
    confirmReturn
} = require('../services/returnService');

// Menampilkan semua pengembalian
const getReturns = async (req, res, next) => {
    try {
        const data = await getAllReturns();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data pengembalian',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

// Mengonfirmasi pengembalian barang
const addReturn = async (req, res, next) => {
    try {
        const data = await confirmReturn(req.body);

        res.status(201).json({
            success: true,
            message: 'Pengembalian dikonfirmasi dan stok diperbarui',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getReturns,
    addReturn
};
