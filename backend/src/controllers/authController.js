const { registerUser, loginUser } = require('../services/authService');

// Controller registrasi
const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);

        res.status(201).json({
            success: true,
            message: 'Registrasi berhasil',
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// Controller login
const login = async (req, res, next) => {
    try {
        const result = await loginUser(req.body);

        res.status(200).json({
            success: true,
            message: 'Login berhasil',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

// Controller untuk melihat identitas pengguna yang sedang login
const getProfile = (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Data pengguna berhasil diambil',
        data: req.user
    });
};

// Controller untuk menguji akses khusus admin
const getAdminAccess = (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Selamat datang di halaman khusus admin',
        data: req.user
    });
};

module.exports = {
    register,
    login,
    getProfile,
    getAdminAccess
};