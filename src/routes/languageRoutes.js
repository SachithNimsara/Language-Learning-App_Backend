const express = require('express');
const router = express.Router();
const languageController = require('../controllers/languageController');
const authenticate = require('../middleware/authenticate');
const { createLanguageValidation, mongoIdValidation } = require('../validators/validators');
const { cacheMiddleware } = require('../config/cache');

// Public routes with caching
router.get('/', cacheMiddleware(3600), languageController.getAllLanguages);
router.get('/:id', cacheMiddleware(3600), mongoIdValidation, languageController.getLanguageById);

// Protected admin routes
router.post('/', authenticate, createLanguageValidation, languageController.createLanguage);
router.put('/:id', authenticate, mongoIdValidation, createLanguageValidation, languageController.updateLanguage);
router.delete('/:id', authenticate, mongoIdValidation, languageController.deleteLanguage);

module.exports = router;
