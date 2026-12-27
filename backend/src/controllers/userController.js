const {
    getAllUsers,
    updateUserRole,
    deleteUser
} = require('../services/userService');

const getUsers = async (req, res, next) => {
    try {
        const data = await getAllUsers();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data pengguna',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

const editRole = async (req, res, next) => {
    try {
        const data = await updateUserRole(req.params.id, req.body.role, req.user.id);

        res.status(200).json({
            success: true,
            message: 'Role pengguna berhasil diperbarui',
            data: data
        });
    } catch (error) {
        next(error);
    }
};

const removeUser = async (req, res, next) => {
    try {
        await deleteUser(req.params.id, req.user.id);

        res.status(200).json({
            success: true,
            message: 'Pengguna berhasil dihapus'
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUsers,
    editRole,
    removeUser
};
