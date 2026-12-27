const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');

const authenticate = async (req, res, next) => {
    try {
        // Mengambil token dari Header Authorization
        const authHeader = req.headers.authorization;

        // Memeriksa apakah token tersedia
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            const error = new Error('Token tidak ditemukan');
            error.statusCode = 401;
            throw error;
        }

        // Mengambil bagian token setelah kata Bearer
        const token = authHeader.split(' ')[1];

        // Memverifikasi token menggunakan JWT Secret
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Mengambil data terbaru, supaya perubahan role langsung berlaku
        const user = await prisma.user.findUnique({
            where: { id: decoded.id },
            select: { id: true, nama: true, email: true, role: true }
        });

        if (!user) {
            const error = new Error('Akun tidak ditemukan, silakan login ulang');
            error.statusCode = 401;
            throw error;
        }

        // Menyimpan data pengguna ke request
        req.user = user;

        // Melanjutkan ke proses berikutnya
        next();

    } catch (error) {
        if (error.name === 'JsonWebTokenError' ||
            error.name === 'TokenExpiredError') {
            error.statusCode = 401;
            error.message = 'Token tidak valid atau sudah kedaluwarsa';
        }

        next(error);
    }
};

module.exports = authenticate;