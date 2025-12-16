const Language = require('../models/Language');

class LanguageRepository {
  async findAll() {
    return await Language.find({ isActive: true }).sort({ name: 1 });
  }

  async findById(id) {
    return await Language.findById(id);
  }

  async findByCode(code) {
    return await Language.findOne({ code: code.toUpperCase() });
  }

  async create(languageData) {
    const language = new Language(languageData);
    return await language.save();
  }

  async updateById(id, updateData) {
    return await Language.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });
  }

  async deleteById(id) {
    return await Language.findByIdAndDelete(id);
  }

  async incrementCounts(id, field) {
    const update = {};
    update[field] = 1;
    return await Language.findByIdAndUpdate(
      id,
      { $inc: update },
      { new: true }
    );
  }
}

module.exports = new LanguageRepository();
