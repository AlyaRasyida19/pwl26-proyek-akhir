const express = require('express');
const router = express.Router();

const { getUsers, editRole, removeUser } = require('../controllers/userController');

const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');
const validate = require('../middlewares/validate');
const validateId = require('../middlewares/validateId');
const roleSchema = require('../validators/userValidator');

router.use(authenticate, authorize('ADMIN'));

router.get('/', getUsers);
router.patch('/:id/role', validateId, validate(roleSchema), editRole);
router.delete('/:id', validateId, removeUser);

module.exports = router;
