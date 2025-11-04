import React, { useState, useEffect } from 'react';
import { fetchCategories, fetchSubCategories, createProduct, updateProduct } from '../api/api';

const ProductForm = ({ product, onSaved }) => {
  const [name, setName] = useState(product?.name || '');
  const [description, setDescription] = useState(product?.description || '');
  const [price, setPrice] = useState(product?.price || '');
  const [images, setImages] = useState(product?.images || []);
  const [categoryId, setCategoryId] = useState(product?.categoryId?._id || '');
  const [subCategoryId, setSubCategoryId] = useState(product?.subCategoryId?._id || '');
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);

  useEffect(() => {
    fetchCategories().then((res) => setCategories(res.data));
  }, []);

  useEffect(() => {
    if (categoryId) {
      fetchSubCategories(categoryId).then((res) => setSubcategories(res.data));
    } else {
      setSubcategories([]);
      setSubCategoryId('');
    }
  }, [categoryId]);

  const handleImageChange = (e) => {
    const files = e.target.files;
    const urls = [];
    for (let i = 0; i < files.length; i++) {
      urls.push(URL.createObjectURL(files[i]));
    }
    setImages(urls);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { name, description, price, images, categoryId, subCategoryId };

    try {
      if (product?._id) {
        await updateProduct(product._id, data);
      } else {
        await createProduct(data);
      }
      onSaved();
    } catch (error) {
      console.error('Save failed', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto p-4 border rounded shadow">
      <input
        className="border p-2 w-full"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Product Name"
        required
      />
      <textarea
        className="border p-2 w-full"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Product Description"
        rows="3"
      />
      <input
        type="number"
        className="border p-2 w-full"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Price"
        required
      />
      <select
        className="border p-2 w-full"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        required
      >
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat._id} value={cat._id}>
            {cat.name}
          </option>
        ))}
      </select>
      <select
        className="border p-2 w-full"
        value={subCategoryId}
        onChange={(e) => setSubCategoryId(e.target.value)}
        disabled={!categoryId}
        required
      >
        <option value="">Select Subcategory</option>
        {subcategories.map((sub) => (
          <option key={sub._id} value={sub._id}>
            {sub.name}
          </option>
        ))}
      </select>
      <input type="file" multiple onChange={handleImageChange} />
      <div className="flex space-x-2 overflow-x-auto">
        {images.map((img, idx) => (
          <img key={idx} src={img} alt={`preview-${idx}`} className="h-16 rounded" />
        ))}
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        {product ? 'Update' : 'Create'} Product
      </button>
    </form>
  );
};

export default ProductForm;
