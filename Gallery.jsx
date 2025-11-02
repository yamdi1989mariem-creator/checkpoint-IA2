import React from 'react';
import ProductCard from './ProductCard';

export default function Gallery({ products, deleteProduct, updateProduct }) {
  return (
    <div className="gallery">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          deleteProduct={deleteProduct}
          updateProduct={updateProduct}
        />
      ))}
    </div>
  );
}