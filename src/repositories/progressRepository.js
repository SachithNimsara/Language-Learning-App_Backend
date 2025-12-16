const Progress = require('../models/Progress');

class ProgressRepository {
  async findByUserAndLanguage(userId, languageId) {
    return await Progress.findOne({
      user: userId,
      language: languageId
    })
      .populate('language')
      .populate('learnedWords.flashcard')
      .populate('completedLessons.lesson')
      .populate('quizScores.quiz');
  }

  async findByUser(userId) {
    return await Progress.find({ user: userId })
      .populate('language')
      .populate('learnedWords.flashcard')
      .populate('completedLessons.lesson')
      .populate('quizScores.quiz');
  }

  async create(progressData) {
    const progress = new Progress(progressData);
    return await progress.save();
  }

  async updateById(id, updateData) {
    return await Progress.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });
  }

  async addLearnedWord(userId, languageId, flashcardId) {
    return await Progress.findOneAndUpdate(
      { user: userId, language: languageId },
      {
        $addToSet: {
          learnedWords: {
            flashcard: flashcardId,
            lastReviewed: Date.now()
          }
        },
        $inc: { 'statistics.totalWordsLearned': 1 }
      },
      { new: true, upsert: true }
    );
  }

  async updateWordMastery(userId, languageId, flashcardId, masteryLevel) {
    return await Progress.findOneAndUpdate(
      {
        user: userId,
        language: languageId,
        'learnedWords.flashcard': flashcardId
      },
      {
        $set: {
          'learnedWords.$.masteryLevel': masteryLevel,
          'learnedWords.$.lastReviewed': Date.now()
        },
        $inc: { 'learnedWords.$.reviewCount': 1 }
      },
      { new: true }
    );
  }

  async addCompletedLesson(userId, languageId, lessonId, score) {
    return await Progress.findOneAndUpdate(
      { user: userId, language: languageId },
      {
        $push: {
          completedLessons: {
            lesson: lessonId,
            completedAt: Date.now(),
            score
          }
        },
        $inc: { 'statistics.totalLessonsCompleted': 1 }
      },
      { new: true, upsert: true }
    );
  }

  async addQuizScore(userId, languageId, quizData) {
    const { quizId, score, totalPoints, timeTaken } = quizData;
    const percentage = (score / totalPoints) * 100;

    const progress = await Progress.findOneAndUpdate(
      { user: userId, language: languageId },
      {
        $push: {
          quizScores: {
            quiz: quizId,
            score,
            totalPoints,
            percentage,
            completedAt: Date.now(),
            timeTaken
          }
        },
        $inc: { 'statistics.totalQuizzesTaken': 1 }
      },
      { new: true, upsert: true }
    );

    // Update average quiz score
    const avgScore =
      progress.quizScores.reduce((sum, qs) => sum + qs.percentage, 0) /
      progress.quizScores.length;

    progress.statistics.averageQuizScore = avgScore;
    await progress.save();

    return progress;
  }

  async updateDailyStreak(userId, languageId) {
    const progress = await Progress.findOne({ user: userId, language: languageId });

    if (!progress) {
      return await this.create({
        user: userId,
        language: languageId,
        dailyStreak: {
          current: 1,
          longest: 1,
          lastActiveDate: Date.now()
        }
      });
    }

    const today = new Date().setHours(0, 0, 0, 0);
    const lastActive = progress.dailyStreak.lastActiveDate
      ? new Date(progress.dailyStreak.lastActiveDate).setHours(0, 0, 0, 0)
      : null;

    if (!lastActive || lastActive < today) {
      const daysSince = lastActive
        ? Math.floor((today - lastActive) / (1000 * 60 * 60 * 24))
        : 0;

      if (daysSince === 1) {
        // Consecutive day
        progress.dailyStreak.current += 1;
        if (progress.dailyStreak.current > progress.dailyStreak.longest) {
          progress.dailyStreak.longest = progress.dailyStreak.current;
        }
      } else if (daysSince > 1) {
        // Streak broken
        progress.dailyStreak.current = 1;
      }

      progress.dailyStreak.lastActiveDate = Date.now();
      await progress.save();
    }

    return progress;
  }

  async deleteById(id) {
    return await Progress.findByIdAndDelete(id);
  }
}

module.exports = new ProgressRepository();
