const languageService = require('../services/languageService');

class LanguageController {
  async getAllLanguages(req, res, next) {
    try {
      const languages = await languageService.getAllLanguages();

      res.status(200).json({
        success: true,
        count: languages.length,
        data: languages
      });
    } catch (error) {
      next(error);
    }
  }

  async getLanguageById(req, res, next) {
    try {
      const language = await languageService.getLanguageById(req.params.id);

      res.status(200).json({
        success: true,
        data: language
      });
    } catch (error) {
      next(error);
    }
  }

  async createLanguage(req, res, next) {
    try {
      const language = await languageService.createLanguage(req.body);

      res.status(201).json({
        success: true,
        message: 'Language created successfully',
        data: language
      });
    } catch (error) {
      next(error);
    }
  }

  async updateLanguage(req, res, next) {
    try {
      const language = await languageService.updateLanguage(
        req.params.id,
        req.body
      );

      res.status(200).json({
        success: true,
        message: 'Language updated successfully',
        data: language
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteLanguage(req, res, next) {
    try {
      const result = await languageService.deleteLanguage(req.params.id);

      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LanguageController();
