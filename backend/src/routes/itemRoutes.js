const express = require('express');
const router = express.Router();

const {
    getItems,
    addItem,
    editItem,
    removeItem
} = require('../controllers/itemController');

const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');

const validate = require('../middlewares/validate');
const validateId = require('../middlewares/validateId');
const itemSchema = require('../validators/itemValidator');

// Endpoint melihat semua barang
router.get('/', authenticate, getItems);

// Endpoint menambahkan barang (khusus admin)
router.post(
    '/',
    authenticate,
    authorize('ADMIN'),
    validate(itemSchema),
    addItem
);

router.put(
    '/:id', 
    authenticate, 
    authorize('ADMIN'), 
    validateId,
    validate(itemSchema), 
    editItem);

router.delete(
    '/:id',
    authenticate,
    authorize('ADMIN'),
    validateId,
    removeItem
);

module.exports = router;