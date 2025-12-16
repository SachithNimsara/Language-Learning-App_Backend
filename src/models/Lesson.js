const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  language: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Language',
    required: true
  },
  type: {
    type: String,
    enum: ['vocabulary', 'grammar', 'conversation', 'pronunciation'],
    required: true
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  order: {
    type: Number,
    default: 0
  },
  content: {
    sections: [{
      title: String,
      text: String,
      examples: [String],
      notes: String
    }]
  },
  vocabulary: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Flashcard'
  }],
  isDaily: {
    type: Boolean,
    default: false
  },
  duration: {
    type: Number, // in minutes
    default: 10
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

lessonSchema.index({ language: 1, level: 1 });
lessonSchema.index({ isDaily: 1, isActive: 1 });

module.exports = mongoose.model('Lesson', lessonSchema);
