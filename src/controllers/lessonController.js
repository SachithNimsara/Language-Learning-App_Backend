const lessonService = require('../services/lessonService');

class LessonController {
  async getAllLessons(req, res, next) {
    try {
      const lessons = await lessonService.getAllLessons(req.query);

      res.status(200).json({
        success: true,
        count: lessons.length,
        data: lessons
      });
    } catch (error) {
      next(error);
    }
  }

  async getLessonById(req, res, next) {
    try {
      const lesson = await lessonService.getLessonById(req.params.id);

      res.status(200).json({
        success: true,
        data: lesson
      });
    } catch (error) {
      next(error);
    }
  }

  async getLessonsByLanguage(req, res, next) {
    try {
      const lessons = await lessonService.getLessonsByLanguage(
        req.params.language
      );

      res.status(200).json({
        success: true,
        count: lessons.length,
        data: lessons
      });
    } catch (error) {
      next(error);
    }
  }

  async getDailyLessons(req, res, next) {
    try {
      const lessons = await lessonService.getDailyLessons();

      res.status(200).json({
        success: true,
        count: lessons.length,
        data: lessons
      });
    } catch (error) {
      next(error);
    }
  }

  async createLesson(req, res, next) {
    try {
      const lesson = await lessonService.createLesson(req.body);

      res.status(201).json({
        success: true,
        message: 'Lesson created successfully',
        data: lesson
      });
    } catch (error) {
      next(error);
    }
  }

  async updateLesson(req, res, next) {
    try {
      const lesson = await lessonService.updateLesson(req.params.id, req.body);

      res.status(200).json({
        success: true,
        message: 'Lesson updated successfully',
        data: lesson
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteLesson(req, res, next) {
    try {
      const result = await lessonService.deleteLesson(req.params.id);

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LessonController();
