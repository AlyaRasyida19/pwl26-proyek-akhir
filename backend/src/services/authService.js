const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');

const registerUser = async (data) => {
    const { nama, email, password } = data;

    // Memeriksa apakah email sudah digunakan
    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        const error = new Error('Email sudah terdaftar');
        error.statusCode = 409;
        throw error;
    }

    // Mengubah password menjadi hash
    const hashedPassword = await bcrypt.hash(password, 10);

    // Menyimpan pengguna ke database
    const newUser = await prisma.user.create({
        data: {
            nama,
            email,
            password: hashedPassword,
            role: 'PEMINJAM'
        }
    });

    // Tidak mengirim password ke pengguna
    const { password: _, ...userWithoutPassword } = newUser;

    return userWithoutPassword;
};


const loginUser = async (data) => {
    const { email, password } = data;

    // Mencari pengguna berdasarkan email
    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (!user) {
        const error = new Error('Email atau password salah');
        error.statusCode = 401;
        throw error;
    }

    // Memeriksa password
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        const error = new Error('Email atau password salah');
        error.statusCode = 401;
        throw error;
    }

    // Membuat JWT Token
    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1d'
        }
    );

    // Menghilangkan password dari data pengguna
    const { password: _, ...userWithoutPassword } = user;

    return {
        user: userWithoutPassword,
        token
    };
};

module.exports = {
    registerUser,
    loginUser
};
