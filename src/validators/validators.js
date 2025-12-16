const { body, param, query, validationResult } = require('express-validator');

// Validation result handler
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

// Auth validations
const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  validate
];

const loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  validate
];

// Language validations
const createLanguageValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Language name is required'),
  body('code')
    .trim()
    .notEmpty()
    .withMessage('Language code is required')
    .isLength({ min: 2, max: 3 })
    .withMessage('Language code must be 2-3 characters'),
  validate
];

// Vocabulary validations
const createVocabularyValidation = [
  body('word')
    .trim()
    .notEmpty()
    .withMessage('Word is required'),
  body('translation')
    .trim()
    .notEmpty()
    .withMessage('Translation is required'),
  body('language')
    .notEmpty()
    .withMessage('Language is required')
    .isMongoId()
    .withMessage('Invalid language ID'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required'),
  body('difficultyLevel')
    .optional()
    .isIn(['easy', 'medium', 'hard'])
    .withMessage('Difficulty level must be easy, medium, or hard'),
  validate
];

// Lesson validations
const createLessonValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Lesson title is required'),
  body('language')
    .notEmpty()
    .withMessage('Language is required')
    .isMongoId()
    .withMessage('Invalid language ID'),
  body('type')
    .notEmpty()
    .withMessage('Lesson type is required')
    .isIn(['vocabulary', 'grammar', 'conversation', 'pronunciation'])
    .withMessage('Invalid lesson type'),
  body('level')
    .optional()
    .isIn(['beginner', 'intermediate', 'advanced'])
    .withMessage('Level must be beginner, intermediate, or advanced'),
  validate
];

// Quiz validations
const createQuizValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Quiz title is required'),
  body('language')
    .notEmpty()
    .withMessage('Language is required')
    .isMongoId()
    .withMessage('Invalid language ID'),
  body('questions')
    .isArray({ min: 1 })
    .withMessage('Quiz must have at least one question'),
  body('questions.*.question')
    .trim()
    .notEmpty()
    .withMessage('Question text is required'),
  body('questions.*.options')
    .isArray({ min: 2 })
    .withMessage('Each question must have at least 2 options'),
  body('questions.*.correctAnswer')
    .isInt({ min: 0 })
    .withMessage('Correct answer index is required'),
  validate
];

const submitQuizValidation = [
  body('quizId')
    .notEmpty()
    .withMessage('Quiz ID is required')
    .isMongoId()
    .withMessage('Invalid quiz ID'),
  body('answers')
    .isArray({ min: 1 })
    .withMessage('Answers array is required'),
  body('timeTaken')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Time taken must be a positive number'),
  validate
];

// Progress validations
const updateProgressValidation = [
  body('language')
    .notEmpty()
    .withMessage('Language is required')
    .isMongoId()
    .withMessage('Invalid language ID'),
  validate
];

const addLearnedWordValidation = [
  body('language')
    .notEmpty()
    .withMessage('Language is required')
    .isMongoId()
    .withMessage('Invalid language ID'),
  body('flashcardId')
    .notEmpty()
    .withMessage('Flashcard ID is required')
    .isMongoId()
    .withMessage('Invalid flashcard ID'),
  validate
];

// MongoDB ID validation
const mongoIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('Invalid ID format'),
  validate
];

module.exports = {
  validate,
  registerValidation,
  loginValidation,
  createLanguageValidation,
  createVocabularyValidation,
  createLessonValidation,
  createQuizValidation,
  submitQuizValidation,
  updateProgressValidation,
  addLearnedWordValidation,
  mongoIdValidation
};
