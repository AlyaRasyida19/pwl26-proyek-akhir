const express = require('express');
const router = express.Router();

const { getHome } = require('../controllers/homeController');

router.get('/', getHome);

const prisma = require('../config/prisma');

router.get('/test-db', async (req, res, next) => {
    try {
        const totalUsers = await prisma.user.count();

        res.json({
            success: true,
            message: 'Koneksi database SIPRA berhasil!',
            totalUsers: totalUsers
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;