import React, { useState, useEffect } from 'react';
import Gallery from './Gallery';
import ProductForm from './ProductForm';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Produit 1', price: '25€', img: 'https://picsum.photos/200?1' },
      { id: 2, name: 'Produit 2', price: '30€', img: 'https://picsum.photos/200?2' },
      { id: 3, name: 'Produit 3', price: '40€', img: 'https://picsum.photos/200?3' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    localStorage.setItem('products', JSON.stringify(products));
  }, [theme, products]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const addProduct = (product) => setProducts([...products, { ...product, id: Date.now() }]);
  const deleteProduct = (id) => setProducts(products.filter((p) => p.id !== id));
  const updateProduct = (updated) => setProducts(products.map((p) => (p.id === updated.id ? updated : p)));

  return (
    <div className={`app ${theme}`}>
      <header>
        <h1>Galerie de Produits</h1>
        <button onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Mode Sombre' : '☀️ Mode Clair'}
        </button>
      </header>

      <ProductForm addProduct={addProduct} />
      <Gallery products={products} deleteProduct={deleteProduct} updateProduct={updateProduct} />
    </div>
  );
}