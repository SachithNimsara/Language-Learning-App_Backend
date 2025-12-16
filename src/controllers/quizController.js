const quizService = require('../services/quizService');

class QuizController {
  async getAllQuizzes(req, res, next) {
    try {
      const quizzes = await quizService.getAllQuizzes(req.query);

      res.status(200).json({
        success: true,
        count: quizzes.length,
        data: quizzes
      });
    } catch (error) {
      next(error);
    }
  }

  async getQuizById(req, res, next) {
    try {
      const quiz = await quizService.getQuizById(req.params.id);

      res.status(200).json({
        success: true,
        data: quiz
      });
    } catch (error) {
      next(error);
    }
  }

  async getQuizzesByLanguage(req, res, next) {
    try {
      const quizzes = await quizService.getQuizzesByLanguage(
        req.params.language
      );

      res.status(200).json({
        success: true,
        count: quizzes.length,
        data: quizzes
      });
    } catch (error) {
      next(error);
    }
  }

  async submitQuiz(req, res, next) {
    try {
      const { quizId, answers, timeTaken } = req.body;

      const result = await quizService.submitQuiz(
        req.user.id,
        quizId,
        answers,
        timeTaken
      );

      res.status(200).json({
        success: true,
        message: 'Quiz submitted successfully',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async createQuiz(req, res, next) {
    try {
      const quiz = await quizService.createQuiz(req.body);

      res.status(201).json({
        success: true,
        message: 'Quiz created successfully',
        data: quiz
      });
    } catch (error) {
      next(error);
    }
  }

  async updateQuiz(req, res, next) {
    try {
      const quiz = await quizService.updateQuiz(req.params.id, req.body);

      res.status(200).json({
        success: true,
        message: 'Quiz updated successfully',
        data: quiz
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteQuiz(req, res, next) {
    try {
      const result = await quizService.deleteQuiz(req.params.id);

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new QuizController();
