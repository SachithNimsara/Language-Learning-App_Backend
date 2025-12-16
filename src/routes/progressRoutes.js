const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progressController');
const authenticate = require('../middleware/authenticate');
const { updateProgressValidation, addLearnedWordValidation } = require('../validators/validators');

// All progress routes require authentication
router.use(authenticate);

router.get('/', progressController.getUserProgress);
router.post('/update', updateProgressValidation, progressController.updateProgress);
router.post('/word/learned', addLearnedWordValidation, progressController.addLearnedWord);
router.post('/word/mastery', progressController.updateWordMastery);
router.post('/lesson/complete', progressController.markLessonComplete);
router.get('/statistics/:language', progressController.getStatistics);

module.exports = router;
