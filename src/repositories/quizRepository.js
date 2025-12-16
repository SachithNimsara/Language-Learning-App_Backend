const Quiz = require('../models/Quiz');

class QuizRepository {
  async findAll(filters = {}) {
    return await Quiz.find({ ...filters, isActive: true })
      .populate('language')
      .select('-questions.correctAnswer'); // Hide correct answers
  }

  async findById(id, includeAnswers = false) {
    const query = Quiz.findById(id).populate('language');
    if (!includeAnswers) {
      query.select('-questions.correctAnswer');
    }
    return await query;
  }

  async findByIdWithAnswers(id) {
    return await Quiz.findById(id).populate('language');
  }

  async findByLanguage(languageId) {
    return await Quiz.find({
      language: languageId,
      isActive: true
    })
      .populate('language')
      .select('-questions.correctAnswer');
  }

  async findByLevel(languageId, level) {
    return await Quiz.find({
      language: languageId,
      level,
      isActive: true
    })
      .populate('language')
      .select('-questions.correctAnswer');
  }

  async create(quizData) {
    // Calculate total points
    if (quizData.questions && quizData.questions.length > 0) {
      quizData.totalPoints = quizData.questions.reduce(
        (sum, q) => sum + (q.points || 1),
        0
      );
    }
    const quiz = new Quiz(quizData);
    return await quiz.save();
  }

  async updateById(id, updateData) {
    return await Quiz.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });
  }

  async deleteById(id) {
    return await Quiz.findByIdAndDelete(id);
  }
}

module.exports = new QuizRepository();
