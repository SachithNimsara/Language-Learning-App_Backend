const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const authenticate = require('../middleware/authenticate');
const { createQuizValidation, submitQuizValidation, mongoIdValidation } = require('../validators/validators');
const { cacheMiddleware } = require('../config/cache');

// Public routes with caching
router.get('/', cacheMiddleware(3600), quizController.getAllQuizzes);
router.get('/:id', cacheMiddleware(3600), mongoIdValidation, quizController.getQuizById);
router.get('/language/:language', cacheMiddleware(3600), quizController.getQuizzesByLanguage);

// Protected routes
router.post('/submit', authenticate, submitQuizValidation, quizController.submitQuiz);

// Protected admin routes
router.post('/', authenticate, createQuizValidation, quizController.createQuiz);
router.put('/:id', authenticate, mongoIdValidation, quizController.updateQuiz);
router.delete('/:id', authenticate, mongoIdValidation, quizController.deleteQuiz);

module.exports = router;
