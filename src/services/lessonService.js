const lessonRepository = require('../repositories/lessonRepository');
const languageRepository = require('../repositories/languageRepository');

class LessonService {
  async getAllLessons(filters = {}) {
    return await lessonRepository.findAll(filters);
  }

  async getLessonById(lessonId) {
    const lesson = await lessonRepository.findById(lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }
    return lesson;
  }

  async getLessonsByLanguage(languageId) {
    // Verify language exists
    await languageRepository.findById(languageId);
    return await lessonRepository.findByLanguage(languageId);
  }

  async getDailyLessons() {
    return await lessonRepository.findDailyLessons();
  }

  async getLessonsByLevel(languageId, level) {
    // Verify language exists
    await languageRepository.findById(languageId);
    return await lessonRepository.findByLevel(languageId, level);
  }

  async createLesson(lessonData) {
    // Verify language exists
    await languageRepository.findById(lessonData.language);

    const lesson = await lessonRepository.create(lessonData);

    // Increment lesson count in language
    await languageRepository.incrementCounts(lessonData.language, 'totalLessons');

    return lesson;
  }

  async updateLesson(lessonId, updateData) {
    const lesson = await lessonRepository.updateById(lessonId, updateData);
    if (!lesson) {
      throw new Error('Lesson not found');
    }
    return lesson;
  }

  async deleteLesson(lessonId) {
    const lesson = await lessonRepository.deleteById(lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }
    return { message: 'Lesson deleted successfully' };
  }
}

module.exports = new LessonService();
