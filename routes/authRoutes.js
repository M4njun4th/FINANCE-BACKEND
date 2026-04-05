/**
 * Routes used to authenticate users and issue tokens.
 */
const express = require('express');
const { register, login } = require('../controllers/authController');
const { validateRequest } = require('../middleware/validate');
const { registerSchema, loginSchema } = require('../validation/authValidation');

const router = express.Router();

router.post('/register', validateRequest(registerSchema), register);
router.post('/login', validateRequest(loginSchema), login);

module.exports = router;
