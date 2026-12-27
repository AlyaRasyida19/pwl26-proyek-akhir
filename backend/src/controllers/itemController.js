const {
    getAllItems,
    createItem,
    updateItem,
    deleteItem
} = require('../services/itemService');

// Menampilkan semua barang
const getItems = async (req, res, next) => {
    try {
        const items = await getAllItems();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data barang',
            data: items
        });
    } catch (error) {
        next(error);
    }
};

// Menambahkan barang baru
const addItem = async (req, res, next) => {
    try {
        const item = await createItem(req.body);

        res.status(201).json({
            success: true,
            message: 'Barang berhasil ditambahkan',
            data: item
        });
    } catch (error) {
        next(error);
    }
};

// Mengubah data barang
const editItem = async (req, res, next) => {
    try {
        const item = await updateItem(req.params.id, req.body);

        res.status(200).json({
            success: true,
            message: 'Barang berhasil diperbarui',
            data: item
        });
    } catch (error) {
        next(error);
    }
};

// Menghapus barang
const removeItem = async (req, res, next) => {
    try {
        await deleteItem(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Barang berhasil dihapus'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getItems,
    addItem,
    editItem,
    removeItem
};