import React from 'react';

const SubCategoryDropdown = ({ subcategories, subCategoryId, setSubCategoryId, disabled }) => (
  <select
    className="border p-2 rounded w-full"
    value={subCategoryId}
    onChange={(e) => setSubCategoryId(e.target.value)}
    disabled={disabled}
  >
    <option value="">All Subcategories</option>
    {subcategories.map((sub) => (
      <option key={sub._id} value={sub._id}>
        {sub.name}
      </option>
    ))}
  </select>
);

export default SubCategoryDropdown;
