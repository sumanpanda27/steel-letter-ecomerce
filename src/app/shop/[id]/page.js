"use client";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';

export default function ProductDetail() {
  const params = useParams();
  const [quantity, setQuantity] = useState(1);
  const [whatsapp, setWhatsapp] = useState('');
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${params.id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [params.id]);

  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading Product...</div>;
  if (!product) return <div style={{ padding: '4rem', textAlign: 'center' }}>Product not found.</div>;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!whatsapp) return alert('Please enter your WhatsApp number');

    try {
      const message = `Hello Admin! I would like to order:
Product: ${product.name} (ID: ${product._id})
Color: ${product.color || 'N/A'}
Size: ${product.size || 'N/A'}
Quantity: ${quantity}
Total: $${(product.price * quantity).toFixed(2)}
My WhatsApp Number: ${whatsapp}

Please let me know how to proceed.`;
      
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/1234567890?text=${encodedMessage}`, '_blank');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="animate-fade-in" style={{ padding: '2rem 0', display: 'flex', gap: '4rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <div className="glass" style={{ flex: 1, minWidth: '300px', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: '8px' }}>
        {product.imageUrl ? (
          <img src={`http://localhost:5000${product.imageUrl}`} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span style={{ fontSize: '2rem', color: 'rgba(255,255,255,0.1)' }}>No Image</span>
        )}
      </div>
      
      <div style={{ flex: 1, minWidth: '300px' }}>
        <h1 className="text-metallic" style={{ fontSize: '3rem', marginBottom: '1rem' }}>{product.name}</h1>
        <p className="product-price" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>${product.price.toFixed(2)}</p>
        
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.6' }}>
          {product.description || 'No description available.'}
        </p>
        
        <div style={{ marginBottom: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <strong>Material:</strong> <span style={{ color: 'var(--text-secondary)' }}>{product.material}</span>
          </div>
          <div>
            <strong>Color:</strong> <span style={{ color: 'var(--text-secondary)' }}>{product.color || 'N/A'}</span>
          </div>
          <div>
            <strong>Size:</strong> <span style={{ color: 'var(--text-secondary)' }}>{product.size || 'N/A'}</span>
          </div>
        </div>

        <form onSubmit={handleCheckout} className="glass" style={{ padding: '2rem', marginTop: '3rem' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Checkout</h3>
          
          <div className="form-group">
            <label>Quantity</label>
            <input 
              type="number" 
              className="form-control" 
              value={quantity} 
              onChange={e => setQuantity(e.target.value)} 
              min="1" 
            />
          </div>
          
          <div className="form-group">
            <label>Your WhatsApp Number</label>
            <input 
              type="text" 
              className="form-control" 
              value={whatsapp} 
              onChange={e => setWhatsapp(e.target.value)} 
              placeholder="+1 234 567 8900" 
              required
            />
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Total: ${(product.price * quantity).toFixed(2)}</span>
            <button type="submit" className="btn btn-primary">Order via WhatsApp</button>
          </div>
        </form>
      </div>
    </main>
  );
}
