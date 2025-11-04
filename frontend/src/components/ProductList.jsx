import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchCategories, fetchSubCategories } from '../api/api';
import CategoryDropdown from './CategoryDropdown';
import SubCategoryDropdown from './SubCategoryDropdown';
import ImageSlider from './ImageSlider';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [categoryId, setCategoryId] = useState('');
  const [subCategoryId, setSubCategoryId] = useState('');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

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

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    const params = { page, limit: 50, search: debouncedSearch, categoryId, subCategoryId };
    fetchProducts(params).then((res) => {
      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);
    });
  }, [debouncedSearch, categoryId, subCategoryId, page]);

  return (
    <div className="container mx-auto p-4">
      <input
        className="border p-2 mb-4 w-full"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex space-x-4 mb-4">
        <CategoryDropdown categories={categories} categoryId={categoryId} setCategoryId={setCategoryId} />
        <SubCategoryDropdown
          subcategories={subcategories}
          subCategoryId={subCategoryId}
          setSubCategoryId={setSubCategoryId}
          disabled={!categoryId}
        />
      </div>

      {products.length === 0 ? (
        <div>No Products Found</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((prod) => (
            <div key={prod._id} className="border rounded p-4 shadow hover:shadow-lg transition">
              <ImageSlider images={prod.images} />
              <h3 className="font-bold mt-2">{prod.name}</h3>
              <p>{prod.description}</p>
              <p className="font-semibold">₹{prod.price}</p>
              <p className="text-sm">Category: {prod.categoryId?.name}</p>
              <p className="text-sm">Subcategory: {prod.subCategoryId?.name}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center mt-4 space-x-4">
        <button className="border p-2 disabled:opacity-50" disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          className="border p-2 disabled:opacity-50"
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductList;
