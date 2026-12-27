const prisma = require('../config/prisma');

// Mengambil semua data barang
const getAllItems = async () => {
    return await prisma.item.findMany({
        include: {
            category: true
        },
        orderBy: {
            id: 'desc'
        }
    });
};

// Menambahkan barang baru
const createItem = async (data) => {
    return await prisma.item.create({
        data: {
            nama: data.nama,
            kodeBarang: data.kodeBarang,
            deskripsi: data.deskripsi,
            stok: data.stok,
            kondisi: data.kondisi || 'Baik',
            categoryId: data.categoryId
        },
        include: {
            category: true
        }
    });
};

const updateItem = async (id, data) => {
    return await prisma.item.update({
        where: { id: Number(id) },
        data: {
            nama: data.nama,
            kodeBarang: data.kodeBarang,
            deskripsi: data.deskripsi,
            stok: data.stok,
            kondisi: data.kondisi,
            categoryId: data.categoryId
        },
        include: { category: true }
    });
};

// Menghapus barang
const deleteItem = async (id) => {
    return await prisma.item.delete({
        where: {
            id: Number(id)
        }
    });
};

module.exports = {
    getAllItems,
    createItem,
    updateItem,
    deleteItem
};