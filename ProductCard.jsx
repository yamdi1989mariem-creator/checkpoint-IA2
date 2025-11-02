import React, { useState } from 'react';

export default function ProductCard({ product, deleteProduct, updateProduct }) {
  const [isEditing, setIsEditing] = useState(false);
  const [edit, setEdit] = useState(product);

  const handleSave = () => {
    updateProduct(edit);
    setIsEditing(false);
  };

  return (
    <div className="product-card">
      {isEditing ? (
        <div className="edit-mode">
          <input value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
          <input value={edit.price} onChange={(e) => setEdit({ ...edit, price: e.target.value })} />
          <button onClick={handleSave}>💾</button>
        </div>
      ) : (
        <>
          <img src={product.img || 'https://picsum.photos/200'} alt={product.name} />
          <h3>{product.name}</h3>
          <p>{product.price}</p>
          <div className="buttons">
            <button onClick={() => setIsEditing(true)}>✏️ Modifier</button>
            <button onClick={() => deleteProduct(product.id)}>🗑️ Supprimer</button>
          </div>
        </>
      )}
    </div>
  );
}