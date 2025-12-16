const mongoose = require('mongoose');

const flashcardSchema = new mongoose.Schema({
  word: {
    type: String,
    required: true
  },
  translation: {
    type: String,
    required: true
  },
  pronunciation: {
    text: String,
    audioUrl: String
  },
  example: String,
  exampleTranslation: String,
  difficultyLevel: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  language: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Language',
    required: true
  },
  category: {
    type: String,
    required: true
  },
  partOfSpeech: {
    type: String,
    enum: ['noun', 'verb', 'adjective', 'adverb', 'preposition', 'conjunction', 'interjection', 'pronoun']
  },
  tags: [String]
}, {
  timestamps: true
});

flashcardSchema.index({ language: 1, category: 1 });
flashcardSchema.index({ difficultyLevel: 1 });

module.exports = mongoose.model('Flashcard', flashcardSchema);
