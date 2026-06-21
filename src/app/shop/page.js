"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading Collection...</div>;

  return (
    <main className="animate-fade-in" style={{ padding: '2rem 0' }}>
      <h1 className="text-metallic" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Shop Collection</h1>
      
      <div className="card-grid">
        {products.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>No active products found.</p>
        ) : (
          products.map(product => (
            <div key={product._id} className="glass product-card">
              <div className="product-image">
                {product.imageUrl && <img src={`http://localhost:5000${product.imageUrl}`} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />}
              </div>
              <h3 className="product-title">{product.name}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Material: {product.material}</p>
              {product.color && <p style={{ color: 'var(--text-secondary)' }}>Color: {product.color}</p>}
              {product.size && <p style={{ color: 'var(--text-secondary)' }}>Size: {product.size}</p>}
              <p className="product-price">${product.price.toFixed(2)}</p>
              <Link href={`/shop/${product._id}`} className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }}>View Details</Link>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
