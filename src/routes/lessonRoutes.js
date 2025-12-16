const express = require('express');
const router = express.Router();
const lessonController = require('../controllers/lessonController');
const authenticate = require('../middleware/authenticate');
const { createLessonValidation, mongoIdValidation } = require('../validators/validators');
const { cacheMiddleware } = require('../config/cache');

// Public routes with caching
router.get('/', cacheMiddleware(3600), lessonController.getAllLessons);
router.get('/daily', cacheMiddleware(1800), lessonController.getDailyLessons);
router.get('/:id', cacheMiddleware(3600), mongoIdValidation, lessonController.getLessonById);
router.get('/language/:language', cacheMiddleware(3600), lessonController.getLessonsByLanguage);

// Protected admin routes
router.post('/', authenticate, createLessonValidation, lessonController.createLesson);
router.put('/:id', authenticate, mongoIdValidation, lessonController.updateLesson);
router.delete('/:id', authenticate, mongoIdValidation, lessonController.deleteLesson);

module.exports = router;
