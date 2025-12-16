const vocabularyService = require('../services/vocabularyService');

class VocabularyController {
  async getAllVocabulary(req, res, next) {
    try {
      const vocabulary = await vocabularyService.getAllVocabulary(req.query);

      res.status(200).json({
        success: true,
        count: vocabulary.length,
        data: vocabulary
      });
    } catch (error) {
      next(error);
    }
  }

  async getVocabularyById(req, res, next) {
    try {
      const vocabulary = await vocabularyService.getVocabularyById(req.params.id);

      res.status(200).json({
        success: true,
        data: vocabulary
      });
    } catch (error) {
      next(error);
    }
  }

  async getVocabularyByCategory(req, res, next) {
    try {
      const vocabulary = await vocabularyService.getVocabularyByCategory(
        req.params.category
      );

      res.status(200).json({
        success: true,
        count: vocabulary.length,
        data: vocabulary
      });
    } catch (error) {
      next(error);
    }
  }

  async getVocabularyByLanguage(req, res, next) {
    try {
      const vocabulary = await vocabularyService.getVocabularyByLanguage(
        req.params.language
      );

      res.status(200).json({
        success: true,
        count: vocabulary.length,
        data: vocabulary
      });
    } catch (error) {
      next(error);
    }
  }

  async getCategoriesByLanguage(req, res, next) {
    try {
      const categories = await vocabularyService.getCategoriesByLanguage(
        req.params.language
      );

      res.status(200).json({
        success: true,
        count: categories.length,
        data: categories
      });
    } catch (error) {
      next(error);
    }
  }

  async createVocabulary(req, res, next) {
    try {
      const vocabulary = await vocabularyService.createVocabulary(req.body);

      res.status(201).json({
        success: true,
        message: 'Vocabulary created successfully',
        data: vocabulary
      });
    } catch (error) {
      next(error);
    }
  }

  async updateVocabulary(req, res, next) {
    try {
      const vocabulary = await vocabularyService.updateVocabulary(
        req.params.id,
        req.body
      );

      res.status(200).json({
        success: true,
        message: 'Vocabulary updated successfully',
        data: vocabulary
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteVocabulary(req, res, next) {
    try {
      const result = await vocabularyService.deleteVocabulary(req.params.id);

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new VocabularyController();
