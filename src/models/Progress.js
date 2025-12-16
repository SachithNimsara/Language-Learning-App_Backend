const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  language: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Language',
    required: true
  },
  learnedWords: [{
    flashcard: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Flashcard'
    },
    masteryLevel: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    lastReviewed: Date,
    reviewCount: {
      type: Number,
      default: 0
    }
  }],
  completedLessons: [{
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson'
    },
    completedAt: {
      type: Date,
      default: Date.now
    },
    score: Number
  }],
  quizScores: [{
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz'
    },
    score: {
      type: Number,
      required: true
    },
    totalPoints: {
      type: Number,
      required: true
    },
    percentage: Number,
    completedAt: {
      type: Date,
      default: Date.now
    },
    timeTaken: Number // in seconds
  }],
  dailyStreak: {
    current: {
      type: Number,
      default: 0
    },
    longest: {
      type: Number,
      default: 0
    },
    lastActiveDate: Date
  },
  statistics: {
    totalWordsLearned: {
      type: Number,
      default: 0
    },
    totalLessonsCompleted: {
      type: Number,
      default: 0
    },
    totalQuizzesTaken: {
      type: Number,
      default: 0
    },
    averageQuizScore: {
      type: Number,
      default: 0
    },
    studyTimeMinutes: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

progressSchema.index({ user: 1, language: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
