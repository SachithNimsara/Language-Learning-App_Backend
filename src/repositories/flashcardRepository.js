const Flashcard = require('../models/Flashcard');

class FlashcardRepository {
  async findAll(filters = {}) {
    return await Flashcard.find(filters).populate('language');
  }

  async findById(id) {
    return await Flashcard.findById(id).populate('language');
  }

  async findByLanguage(languageId) {
    return await Flashcard.find({ language: languageId }).populate('language');
  }

  async findByCategory(category) {
    return await Flashcard.find({ category }).populate('language');
  }

  async findByLanguageAndCategory(languageId, category) {
    return await Flashcard.find({
      language: languageId,
      category
    }).populate('language');
  }

  async findByDifficulty(difficultyLevel) {
    return await Flashcard.find({ difficultyLevel }).populate('language');
  }

  async create(flashcardData) {
    const flashcard = new Flashcard(flashcardData);
    return await flashcard.save();
  }

  async updateById(id, updateData) {
    return await Flashcard.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });
  }

  async deleteById(id) {
    return await Flashcard.findByIdAndDelete(id);
  }

  async getCategories(languageId) {
    return await Flashcard.distinct('category', { language: languageId });
  }
}

module.exports = new FlashcardRepository();
