const express = require('express');
const router = express.Router();

const {
    getBorrowings,
    getOwnBorrowings,
    getBorrowing,
    addBorrowing,
    approve,
    reject,
    handOver,
    askReturn
} = require('../controllers/borrowingController');

const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validate');
const validateId = require('../middlewares/validateId');
const { borrowingSchema, rejectSchema } = require('../validators/borrowingValidator');

// Semua endpoint di bawah ini wajib login
router.use(authenticate);

// Endpoint untuk peminjam
router.get('/saya', authorize('PEMINJAM'), getOwnBorrowings);
router.post('/', authorize('PEMINJAM'), validate(borrowingSchema), addBorrowing);
router.patch('/:id/ajukan-pengembalian', authorize('PEMINJAM'), validateId, askReturn);

// Endpoint untuk admin
router.get('/', authorize('ADMIN'), getBorrowings);
router.patch('/:id/setujui', authorize('ADMIN'), validateId, approve);
router.patch('/:id/tolak', authorize('ADMIN'), validateId, validate(rejectSchema), reject);
router.patch('/:id/serahkan', authorize('ADMIN'), validateId, handOver);

// Endpoint untuk pemilik peminjaman dan admin
router.get('/:id', validateId, getBorrowing);

module.exports = router;
