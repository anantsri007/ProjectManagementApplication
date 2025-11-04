import React from 'react';

const CategoryDropdown = ({ categories, categoryId, setCategoryId }) => {
  return (
    <select
      className="border p-2 rounded w-full"
      value={categoryId}
      onChange={(e) => setCategoryId(e.target.value)}
    >
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat._id} value={cat._id}>
          {cat.name}
        </option>
      ))}
    </select>
  );
};

export default CategoryDropdown;
