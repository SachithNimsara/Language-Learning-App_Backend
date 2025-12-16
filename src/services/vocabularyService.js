const flashcardRepository = require('../repositories/flashcardRepository');
const languageRepository = require('../repositories/languageRepository');

class VocabularyService {
  async getAllVocabulary(filters = {}) {
    return await flashcardRepository.findAll(filters);
  }

  async getVocabularyById(vocabularyId) {
    const vocabulary = await flashcardRepository.findById(vocabularyId);
    if (!vocabulary) {
      throw new Error('Vocabulary not found');
    }
    return vocabulary;
  }

  async getVocabularyByLanguage(languageId) {
    // Verify language exists
    await languageRepository.findById(languageId);
    return await flashcardRepository.findByLanguage(languageId);
  }

  async getVocabularyByCategory(category) {
    return await flashcardRepository.findByCategory(category);
  }

  async getVocabularyByLanguageAndCategory(languageId, category) {
    // Verify language exists
    await languageRepository.findById(languageId);
    return await flashcardRepository.findByLanguageAndCategory(languageId, category);
  }

  async getVocabularyByDifficulty(difficultyLevel) {
    return await flashcardRepository.findByDifficulty(difficultyLevel);
  }

  async getCategoriesByLanguage(languageId) {
    // Verify language exists
    await languageRepository.findById(languageId);
    return await flashcardRepository.getCategories(languageId);
  }

  async createVocabulary(vocabularyData) {
    // Verify language exists
    await languageRepository.findById(vocabularyData.language);

    const vocabulary = await flashcardRepository.create(vocabularyData);

    // Increment vocabulary count in language
    await languageRepository.incrementCounts(vocabularyData.language, 'totalVocabulary');

    return vocabulary;
  }

  async updateVocabulary(vocabularyId, updateData) {
    const vocabulary = await flashcardRepository.updateById(vocabularyId, updateData);
    if (!vocabulary) {
      throw new Error('Vocabulary not found');
    }
    return vocabulary;
  }

  async deleteVocabulary(vocabularyId) {
    const vocabulary = await flashcardRepository.deleteById(vocabularyId);
    if (!vocabulary) {
      throw new Error('Vocabulary not found');
    }
    return { message: 'Vocabulary deleted successfully' };
  }
}

module.exports = new VocabularyService();
