const progressRepository = require('../repositories/progressRepository');
const languageRepository = require('../repositories/languageRepository');
const flashcardRepository = require('../repositories/flashcardRepository');
const lessonRepository = require('../repositories/lessonRepository');

class ProgressService {
  async getUserProgress(userId, languageId = null) {
    if (languageId) {
      // Verify language exists
      await languageRepository.findById(languageId);
      return await progressRepository.findByUserAndLanguage(userId, languageId);
    }

    // Return all progress for user
    return await progressRepository.findByUser(userId);
  }

  async updateProgress(userId, languageId, progressData) {
    // Verify language exists
    await languageRepository.findById(languageId);

    let progress = await progressRepository.findByUserAndLanguage(userId, languageId);

    if (!progress) {
      // Create new progress if doesn't exist
      progress = await progressRepository.create({
        user: userId,
        language: languageId,
        ...progressData
      });
    } else {
      // Update existing progress
      progress = await progressRepository.updateById(progress._id, progressData);
    }

    // Update daily streak
    await progressRepository.updateDailyStreak(userId, languageId);

    return progress;
  }

  async addLearnedWord(userId, languageId, flashcardId) {
    // Verify flashcard exists
    await flashcardRepository.findById(flashcardId);

    // Add word to learned words
    const progress = await progressRepository.addLearnedWord(
      userId,
      languageId,
      flashcardId
    );

    // Update daily streak
    await progressRepository.updateDailyStreak(userId, languageId);

    return progress;
  }

  async updateWordMastery(userId, languageId, flashcardId, masteryLevel) {
    // Verify flashcard exists
    await flashcardRepository.findById(flashcardId);

    // Update word mastery
    const progress = await progressRepository.updateWordMastery(
      userId,
      languageId,
      flashcardId,
      masteryLevel
    );

    if (!progress) {
      throw new Error('Progress not found for this word');
    }

    return progress;
  }

  async markLessonComplete(userId, languageId, lessonId, score = null) {
    // Verify lesson exists
    await lessonRepository.findById(lessonId);

    // Add completed lesson
    const progress = await progressRepository.addCompletedLesson(
      userId,
      languageId,
      lessonId,
      score
    );

    // Update daily streak
    await progressRepository.updateDailyStreak(userId, languageId);

    return progress;
  }

  async getStatistics(userId, languageId) {
    const progress = await progressRepository.findByUserAndLanguage(
      userId,
      languageId
    );

    if (!progress) {
      return {
        totalWordsLearned: 0,
        totalLessonsCompleted: 0,
        totalQuizzesTaken: 0,
        averageQuizScore: 0,
        currentStreak: 0,
        longestStreak: 0,
        studyTimeMinutes: 0
      };
    }

    return {
      totalWordsLearned: progress.statistics.totalWordsLearned,
      totalLessonsCompleted: progress.statistics.totalLessonsCompleted,
      totalQuizzesTaken: progress.statistics.totalQuizzesTaken,
      averageQuizScore: Math.round(progress.statistics.averageQuizScore * 100) / 100,
      currentStreak: progress.dailyStreak.current,
      longestStreak: progress.dailyStreak.longest,
      studyTimeMinutes: progress.statistics.studyTimeMinutes,
      recentActivity: {
        lastActiveDate: progress.dailyStreak.lastActiveDate,
        recentLessons: progress.completedLessons.slice(-5),
        recentQuizzes: progress.quizScores.slice(-5)
      }
    };
  }
}

module.exports = new ProgressService();
