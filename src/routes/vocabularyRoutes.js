const express = require('express');
const router = express.Router();
const vocabularyController = require('../controllers/vocabularyController');
const authenticate = require('../middleware/authenticate');
const { createVocabularyValidation, mongoIdValidation } = require('../validators/validators');
const { cacheMiddleware } = require('../config/cache');

// Public routes with caching
router.get('/', cacheMiddleware(3600), vocabularyController.getAllVocabulary);
router.get('/category/:category', cacheMiddleware(3600), vocabularyController.getVocabularyByCategory);
router.get('/language/:language', cacheMiddleware(3600), vocabularyController.getVocabularyByLanguage);
router.get('/language/:language/categories', cacheMiddleware(3600), vocabularyController.getCategoriesByLanguage);
router.get('/:id', cacheMiddleware(3600), mongoIdValidation, vocabularyController.getVocabularyById);

// Protected admin routes
router.post('/', authenticate, createVocabularyValidation, vocabularyController.createVocabulary);
router.put('/:id', authenticate, mongoIdValidation, vocabularyController.updateVocabulary);
router.delete('/:id', authenticate, mongoIdValidation, vocabularyController.deleteVocabulary);

module.exports = router;
