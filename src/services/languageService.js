const languageRepository = require('../repositories/languageRepository');

class LanguageService {
  async getAllLanguages() {
    return await languageRepository.findAll();
  }

  async getLanguageById(languageId) {
    const language = await languageRepository.findById(languageId);
    if (!language) {
      throw new Error('Language not found');
    }
    return language;
  }

  async getLanguageByCode(code) {
    const language = await languageRepository.findByCode(code);
    if (!language) {
      throw new Error('Language not found');
    }
    return language;
  }

  async createLanguage(languageData) {
    // Check if language already exists
    const existing = await languageRepository.findByCode(languageData.code);
    if (existing) {
      throw new Error('Language with this code already exists');
    }

    return await languageRepository.create(languageData);
  }

  async updateLanguage(languageId, updateData) {
    const language = await languageRepository.updateById(languageId, updateData);
    if (!language) {
      throw new Error('Language not found');
    }
    return language;
  }

  async deleteLanguage(languageId) {
    const language = await languageRepository.deleteById(languageId);
    if (!language) {
      throw new Error('Language not found');
    }
    return { message: 'Language deleted successfully' };
  }
}

module.exports = new LanguageService();
