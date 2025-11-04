const express = require('express');
const cors = require('cors');
require('dotenv').config();

const categoryRoutes = require('./routes/category');
const subCategoryRoutes = require('./routes/subcategory');
const productRoutes = require('./routes/product');

const app = express();

app.use(cors());
app.use(express.json());

// Mount routers
app.use('/api/categories', categoryRoutes);
app.use('/api/subcategories', subCategoryRoutes);
app.use('/api/products', productRoutes);

// Simple root route to confirm API is running
app.get('/', (req, res) => {
  res.send('Product Management API Running');
});

module.exports = app;
