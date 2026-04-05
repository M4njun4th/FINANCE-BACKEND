/**
 * Summary data for dashboards, accessible to any reader role.
 */
const express = require('express');
const { getSummary } = require('../controllers/summaryController');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');

const router = express.Router();

router.use(authenticate);
router.get('/', requireRole('viewer', 'analyst', 'admin'), getSummary);

module.exports = router;
