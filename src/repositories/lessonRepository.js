const Lesson = require('../models/Lesson');

class LessonRepository {
  async findAll(filters = {}) {
    return await Lesson.find({ ...filters, isActive: true })
      .populate('language')
      .populate('vocabulary')
      .sort({ order: 1 });
  }

  async findById(id) {
    return await Lesson.findById(id)
      .populate('language')
      .populate('vocabulary');
  }

  async findByLanguage(languageId) {
    return await Lesson.find({
      language: languageId,
      isActive: true
    })
      .populate('language')
      .sort({ order: 1 });
  }

  async findDailyLessons() {
    return await Lesson.find({
      isDaily: true,
      isActive: true
    })
      .populate('language')
      .populate('vocabulary');
  }

  async findByLevel(languageId, level) {
    return await Lesson.find({
      language: languageId,
      level,
      isActive: true
    })
      .populate('language')
      .sort({ order: 1 });
  }

  async create(lessonData) {
    const lesson = new Lesson(lessonData);
    return await lesson.save();
  }

  async updateById(id, updateData) {
    return await Lesson.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });
  }

  async deleteById(id) {
    return await Lesson.findByIdAndDelete(id);
  }
}

module.exports = new LessonRepository();
