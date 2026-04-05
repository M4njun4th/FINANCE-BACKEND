/**
 * Secured routes for finance record CRUD and list operations.
 */
const express = require('express');
const {
  createRecord,
  listRecords,
  getRecord,
  updateRecord,
  deleteRecord
} = require('../controllers/recordController');
const { authenticate } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { validateRequest } = require('../middleware/validate');
const {
  createRecordSchema,
  updateRecordSchema,
  recordFilterSchema
} = require('../validation/recordValidation');

const router = express.Router();

router.use(authenticate);

const readRoles = requireRole('viewer', 'analyst', 'admin');

router.get('/', validateRequest(recordFilterSchema, 'query'), readRoles, listRecords);
router.get('/:recordId', readRoles, getRecord);

router.post('/', requireRole('admin'), validateRequest(createRecordSchema), createRecord);
router.put('/:recordId', requireRole('admin'), validateRequest(updateRecordSchema), updateRecord);
router.delete('/:recordId', requireRole('admin'), deleteRecord);

module.exports = router;
