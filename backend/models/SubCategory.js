const mongoose = require('mongoose');
const SubCategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
});
module.exports = mongoose.model('SubCategory', SubCategorySchema);
