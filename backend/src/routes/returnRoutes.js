const express = require('express');
const router = express.Router();

const { getReturns, addReturn } = require('../controllers/returnController');

const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validate');
const returnSchema = require('../validators/returnValidator');

// Semua endpoint pengembalian khusus admin
router.use(authenticate, authorize('ADMIN'));

router.get('/', getReturns);
router.post('/', validate(returnSchema), addReturn);

module.exports = router;
