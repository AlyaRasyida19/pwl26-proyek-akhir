const express = require('express');
const router = express.Router();

const {
    getCategories,
    addCategory,
    editCategory,
    removeCategory
} = require('../controllers/categoryController');

const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');

const validate = require('../middlewares/validate');
const validateId = require('../middlewares/validateId');
const { categorySchema } = require('../validators/categoryValidator');

// Endpoint melihat semua kategori
router.get('/', authenticate, getCategories);

// Endpoint menambahkan kategori (khusus admin)
router.post(
    '/',
    authenticate,
    authorize('ADMIN'),
    validate(categorySchema),
    addCategory
);

// Endpoint mengubah kategori (khusus admin)
router.put(
    '/:id',
    authenticate,
    authorize('ADMIN'),
    validateId,
    validate(categorySchema),
    editCategory
);

// Endpoint menghapus kategori (khusus admin)
router.delete(
    '/:id',
    authenticate,
    authorize('ADMIN'),
    validateId,
    removeCategory
);

module.exports = router;