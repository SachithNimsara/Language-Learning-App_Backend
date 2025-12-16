const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authenticate = require('../middleware/authenticate');
const { registerValidation, loginValidation } = require('../validators/validators');

// Public routes
router.post('/register', registerValidation, authController.register);
router.post('/login', loginValidation, authController.login);

// Protected routes
router.get('/profile', authenticate, authController.getProfile);
router.put('/language-preferences', authenticate, authController.updateLanguagePreferences);

module.exports = router;
