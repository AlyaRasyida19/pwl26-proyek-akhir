const prisma = require('../config/prisma');

const kolomAman = {
    id: true,
    nama: true,
    email: true,
    role: true,
    createdAt: true
};

const getAllUsers = async () => {
    return await prisma.user.findMany({
        select: {
            ...kolomAman,
            _count: { select: { borrowings: true } }
        },
        orderBy: { id: 'desc' }
    });
};

const updateUserRole = async (id, role, adminId) => {
    if (Number(id) === adminId) {
        const error = new Error('Anda tidak dapat mengubah role akun sendiri');
        error.statusCode = 400;
        throw error;
    }

    return await prisma.user.update({
        where: { id: Number(id) },
        data: { role: role },
        select: kolomAman
    });
};

const deleteUser = async (id, adminId) => {
    if (Number(id) === adminId) {
        const error = new Error('Anda tidak dapat menghapus akun sendiri');
        error.statusCode = 400;
        throw error;
    }

    const jumlahPeminjaman = await prisma.borrowing.count({
        where: { userId: Number(id) }
    });

    if (jumlahPeminjaman > 0) {
        const error = new Error('Pengguna tidak dapat dihapus karena memiliki riwayat peminjaman');
        error.statusCode = 409;
        throw error;
    }

    await prisma.user.delete({
        where: { id: Number(id) }
    });
};

module.exports = {
    getAllUsers,
    updateUserRole,
    deleteUser
};
