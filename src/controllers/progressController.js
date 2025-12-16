const progressService = require('../services/progressService');

class ProgressController {
  async getUserProgress(req, res, next) {
    try {
      const { language } = req.query;

      const progress = await progressService.getUserProgress(
        req.user.id,
        language
      );

      res.status(200).json({
        success: true,
        data: progress
      });
    } catch (error) {
      next(error);
    }
  }

  async updateProgress(req, res, next) {
    try {
      const { language, ...progressData } = req.body;

      const progress = await progressService.updateProgress(
        req.user.id,
        language,
        progressData
      );

      res.status(200).json({
        success: true,
        message: 'Progress updated successfully',
        data: progress
      });
    } catch (error) {
      next(error);
    }
  }

  async addLearnedWord(req, res, next) {
    try {
      const { language, flashcardId } = req.body;

      const progress = await progressService.addLearnedWord(
        req.user.id,
        language,
        flashcardId
      );

      res.status(200).json({
        success: true,
        message: 'Word added to learned words',
        data: progress
      });
    } catch (error) {
      next(error);
    }
  }

  async updateWordMastery(req, res, next) {
    try {
      const { language, flashcardId, masteryLevel } = req.body;

      const progress = await progressService.updateWordMastery(
        req.user.id,
        language,
        flashcardId,
        masteryLevel
      );

      res.status(200).json({
        success: true,
        message: 'Word mastery updated',
        data: progress
      });
    } catch (error) {
      next(error);
    }
  }

  async markLessonComplete(req, res, next) {
    try {
      const { language, lessonId, score } = req.body;

      const progress = await progressService.markLessonComplete(
        req.user.id,
        language,
        lessonId,
        score
      );

      res.status(200).json({
        success: true,
        message: 'Lesson marked as complete',
        data: progress
      });
    } catch (error) {
      next(error);
    }
  }

  async getStatistics(req, res, next) {
    try {
      const { language } = req.params;

      const statistics = await progressService.getStatistics(
        req.user.id,
        language
      );

      res.status(200).json({
        success: true,
        data: statistics
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProgressController();
