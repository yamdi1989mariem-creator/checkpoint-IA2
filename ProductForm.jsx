import React, { useState } from 'react';

export default function ProductForm({ addProduct }) {
  const [form, setForm] = useState({ name: '', price: '', img: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return alert('Nom et prix obligatoires');
    addProduct(form);
    setForm({ name: '', price: '', img: '' });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Nom du produit" value={form.name} onChange={handleChange} />
      <input name="price" placeholder="Prix" value={form.price} onChange={handleChange} />
      <input name="img" placeholder="URL image (optionnel)" value={form.img} onChange={handleChange} />
      <button type="submit">Ajouter</button>
    </form>
  );
}