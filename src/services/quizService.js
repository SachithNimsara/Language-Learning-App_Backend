const quizRepository = require('../repositories/quizRepository');
const languageRepository = require('../repositories/languageRepository');
const progressRepository = require('../repositories/progressRepository');

class QuizService {
  async getAllQuizzes(filters = {}) {
    return await quizRepository.findAll(filters);
  }

  async getQuizById(quizId) {
    const quiz = await quizRepository.findById(quizId);
    if (!quiz) {
      throw new Error('Quiz not found');
    }
    return quiz;
  }

  async getQuizzesByLanguage(languageId) {
    // Verify language exists
    await languageRepository.findById(languageId);
    return await quizRepository.findByLanguage(languageId);
  }

  async getQuizzesByLevel(languageId, level) {
    // Verify language exists
    await languageRepository.findById(languageId);
    return await quizRepository.findByLevel(languageId, level);
  }

  async submitQuiz(userId, quizId, answers, timeTaken) {
    // Get quiz with answers
    const quiz = await quizRepository.findByIdWithAnswers(quizId);
    if (!quiz) {
      throw new Error('Quiz not found');
    }

    // Calculate score
    let score = 0;
    const results = [];

    quiz.questions.forEach((question, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer === question.correctAnswer;

      if (isCorrect) {
        score += question.points || 1;
      }

      results.push({
        questionIndex: index,
        question: question.question,
        userAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation,
        points: isCorrect ? question.points || 1 : 0
      });
    });

    const totalPoints = quiz.totalPoints;
    const percentage = (score / totalPoints) * 100;

    // Save quiz score to progress
    await progressRepository.addQuizScore(userId, quiz.language._id, {
      quizId: quiz._id,
      score,
      totalPoints,
      timeTaken
    });

    // Update daily streak
    await progressRepository.updateDailyStreak(userId, quiz.language._id);

    return {
      quizId: quiz._id,
      quizTitle: quiz.title,
      score,
      totalPoints,
      percentage: Math.round(percentage * 100) / 100,
      timeTaken,
      results
    };
  }

  async createQuiz(quizData) {
    // Verify language exists
    await languageRepository.findById(quizData.language);

    return await quizRepository.create(quizData);
  }

  async updateQuiz(quizId, updateData) {
    const quiz = await quizRepository.updateById(quizId, updateData);
    if (!quiz) {
      throw new Error('Quiz not found');
    }
    return quiz;
  }

  async deleteQuiz(quizId) {
    const quiz = await quizRepository.deleteById(quizId);
    if (!quiz) {
      throw new Error('Quiz not found');
    }
    return { message: 'Quiz deleted successfully' };
  }
}

module.exports = new QuizService();
