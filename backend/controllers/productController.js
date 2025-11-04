const Product = require('../models/Product');

exports.getAll = async (req, res) => {
  const { page = 1, limit = 50, search = '', categoryId, subCategoryId } = req.query;
  let filter = {};

  if (categoryId) filter.categoryId = categoryId;
  if (subCategoryId) filter.subCategoryId = subCategoryId;

  if (search) {
    const regex = new RegExp(search, 'i');
    filter.$or = [{ name: regex }, { description: regex }];
  }

  const totalCount = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .populate('categoryId', 'name')
    .populate('subCategoryId', 'name')
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json({
    products,
    totalPages: Math.ceil(totalCount / limit),
    totalCount,
    currentPage: Number(page),
  });
};

exports.create = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

exports.update = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
};

exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
};
