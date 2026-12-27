const express = require('express');
const router = express.Router();

const { getSummary } = require('../controllers/dashboardController');
const authenticate = require('../middlewares/authMiddleware');

// Isi ringkasan menyesuaikan role pengguna yang login
router.get('/', authenticate, getSummary);

module.exports = router;
