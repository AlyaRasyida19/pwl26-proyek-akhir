const {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory
} = require('../services/categoryService');

// Menampilkan semua kategori
const getCategories = async (req, res, next) => {
    try {
        const categories = await getAllCategories();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data kategori',
            data: categories
        });
    } catch (error) {
        next(error);
    }
};

// Menambahkan kategori baru
const addCategory = async (req, res, next) => {
    try {
        const { nama } = req.body;

        const category = await createCategory(nama);

        res.status(201).json({
            success: true,
            message: 'Kategori berhasil ditambahkan',
            data: category
        });
    } catch (error) {
        next(error);
    }
};

// Mengubah kategori
const editCategory = async (req, res, next) => {
    try {
        const category = await updateCategory(req.params.id, req.body.nama);

        res.status(200).json({
            success: true,
            message: 'Kategori berhasil diperbarui',
            data: category
        });
    } catch (error) {
        next(error);
    }
};

// Menghapus kategori
const removeCategory = async (req, res, next) => {
    try {
        await deleteCategory(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Kategori berhasil dihapus'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getCategories,
    addCategory,
    editCategory,
    removeCategory
};