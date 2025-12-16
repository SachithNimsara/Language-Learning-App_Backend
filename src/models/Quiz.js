const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  language: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Language',
    required: true
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  category: String,
  questions: [{
    question: {
      type: String,
      required: true
    },
    options: [{
      type: String,
      required: true
    }],
    correctAnswer: {
      type: Number, // index of correct option
      required: true
    },
    explanation: String,
    points: {
      type: Number,
      default: 1
    }
  }],
  totalPoints: Number,
  timeLimit: Number, // in seconds
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

quizSchema.index({ language: 1, level: 1 });

module.exports = mongoose.model('Quiz', quizSchema);
