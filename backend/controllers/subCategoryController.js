const SubCategory = require('../models/SubCategory');

exports.getAll = async (req, res) => {
  const filter = req.query.categoryId ? { categoryId: req.query.categoryId } : {};
  const subCategories = await SubCategory.find(filter);
  res.json(subCategories);
};

exports.create = async (req, res) => {
  const subCategory = await SubCategory.create(req.body);
  res.json(subCategory);
};

exports.update = async (req, res) => {
  const subCategory = await SubCategory.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(subCategory);
};

exports.delete = async (req, res) => {
  await SubCategory.findByIdAndDelete(req.params.id);
  res.json({ message: 'SubCategory deleted' });
};
