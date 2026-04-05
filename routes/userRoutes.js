/**
 * Admin-only endpoints to audit and adjust user state.
 */
const express = require('express');
const { listUsers, updateRole, updateStatus } = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { validateRequest } = require('../middleware/validate');
const { updateRoleSchema, updateStatusSchema } = require('../validation/userValidation');

const router = express.Router();

router.use(authenticate);

const adminOnly = requireRole('admin');

router.get('/', adminOnly, listUsers);
router.patch('/:userId/role', adminOnly, validateRequest(updateRoleSchema), updateRole);
router.patch('/:userId/status', adminOnly, validateRequest(updateStatusSchema), updateStatus);

module.exports = router;
