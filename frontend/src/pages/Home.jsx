import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';

const Home = () => {
  const [editingProduct, setEditingProduct] = useState(null);
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-bold mb-4">Product Management</h1>
      <ProductForm
        product={editingProduct}
        onSaved={() => {
          setEditingProduct(null);
          setRefresh((r) => !r);
        }}
      />
      <ProductList key={refresh} />
    </div>
  );
};

export default Home;
