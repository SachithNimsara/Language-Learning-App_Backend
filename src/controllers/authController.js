const authService = require('../services/authService');

class AuthController {
  async register(req, res, next) {
    try {
      const { name, email, password } = req.body;

      const result = await authService.register({ name, email, password });

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const result = await authService.login(email, password);

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req, res, next) {
    try {
      const user = await authService.getUserById(req.user.id);

      res.status(200).json({
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  }

  async updateLanguagePreferences(req, res, next) {
    try {
      const { languagePreferences } = req.body;

      const user = await authService.updateLanguagePreferences(
        req.user.id,
        languagePreferences
      );

      res.status(200).json({
        success: true,
        message: 'Language preferences updated',
        data: user
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
