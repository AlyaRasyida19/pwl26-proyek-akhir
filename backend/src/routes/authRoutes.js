const express = require('express');
const router = express.Router();

const {
    register,
    login,
    getProfile,
    getAdminAccess
} = require('../controllers/authController');

const validate = require('../middlewares/validate');
const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');

const {
    registerSchema,
    loginSchema
} = require('../validators/authValidator');

// Endpoint registrasi peminjam
router.post('/register', validate(registerSchema), register);

// Endpoint login
router.post('/login', validate(loginSchema), login);

// Endpoint melihat profil pengguna
router.get('/saya', authenticate, getProfile);

// Endpoint khusus admin
router.get('/admin', authenticate, authorize('ADMIN'), getAdminAccess);

module.exports = router;