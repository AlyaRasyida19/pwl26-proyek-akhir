const prisma = require('../config/prisma');

// Mengambil semua kategori
const getAllCategories = async () => {
    return await prisma.category.findMany({
        // Ikut menghitung jumlah barang di setiap kategori
        include: {
            _count: { select: { items: true } }
        },
        orderBy: {
            id: 'desc'
        }
    });
};

// Menambahkan kategori baru
const createCategory = async (nama) => {
    return await prisma.category.create({
        data: {
            nama: nama
        }
    });
};

// Mengubah nama kategori
const updateCategory = async (id, nama) => {
    return await prisma.category.update({
        where: { id: Number(id) },
        data: { nama: nama }
    });
};

// Menghapus kategori
const deleteCategory = async (id) => {
    return await prisma.category.delete({
        where: { id: Number(id) }
    });
};

module.exports = {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory
};