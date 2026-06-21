"use client";
import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const router = useRouter();

  const [summary, setSummary] = useState(null);
  const [orders, setOrders] = useState([]);
  const [customRequests, setCustomRequests] = useState([]);
  const [products, setProducts] = useState([]);
  
  // New Product Form
  const [newProduct, setNewProduct] = useState({ name: '', price: '', material: 'Stainless Steel', color: '', size: '' });
  const [productImage, setProductImage] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'Admin') {
      router.push('/login');
      return;
    }

    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [sumRes, ordRes, custRes, prodRes] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/summary'),
        axios.get('http://localhost:5000/api/orders/all'),
        axios.get('http://localhost:5000/api/custom-orders/all'),
        axios.get('http://localhost:5000/api/products/all')
      ]);
      setSummary(sumRes.data);
      setOrders(ordRes.data);
      setCustomRequests(custRes.data);
      setProducts(prodRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', newProduct.name);
      formData.append('price', newProduct.price);
      formData.append('material', newProduct.material);
      formData.append('color', newProduct.color);
      formData.append('size', newProduct.size);
      if (productImage) {
        formData.append('image', productImage);
      }

      if (editingProduct) {
        await axios.put(`http://localhost:5000/api/products/${editingProduct}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await axios.post('http://localhost:5000/api/products', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      setNewProduct({ name: '', price: '', material: 'Stainless Steel', color: '', size: '' });
      setProductImage(null);
      setEditingProduct(null);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const initEdit = (p) => {
    setEditingProduct(p._id);
    setNewProduct({ 
      name: p.name || '', 
      price: p.price || '', 
      material: p.material || 'Stainless Steel', 
      color: p.color || '', 
      size: p.size || '' 
    });
    setProductImage(null);
  };

  const toggleProductStatus = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/products/${id}/toggle`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (!summary) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading Admin Data...</div>;

  return (
    <main className="animate-fade-in" style={{ padding: '2rem 0' }}>
      <h1 className="text-metallic" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Admin Dashboard</h1>
      
      {/* Summary Cards */}
      <div style={{ display: 'flex', gap: '2rem', marginBottom: '4rem' }}>
        <div className="glass" style={{ flex: 1, padding: '2rem', textAlign: 'center' }}>
          <h3>Total Revenue</h3>
          <p className="text-metallic" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>${summary.totalRevenue}</p>
        </div>
        <div className="glass" style={{ flex: 1, padding: '2rem', textAlign: 'center' }}>
          <h3>Standard Orders</h3>
          <p className="text-metallic" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{summary.totalOrders}</p>
        </div>
        <div className="glass" style={{ flex: 1, padding: '2rem', textAlign: 'center' }}>
          <h3>Custom Requests</h3>
          <p className="text-metallic" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{summary.totalCustomRequests}</p>
        </div>
      </div>

      {/* Product Management */}
      <section style={{ marginBottom: '4rem' }}>
        <h2>Product Management</h2>
        
        {/* Add Product Form */}
        <form onSubmit={handleAddProduct} className="glass" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div style={{ flex: 2, minWidth: '200px' }}>
            <label>Name</label>
            <input type="text" className="form-control" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
          </div>
          <div style={{ flex: 1, minWidth: '100px' }}>
            <label>Price</label>
            <input type="number" className="form-control" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
          </div>
          <div style={{ flex: 1, minWidth: '100px' }}>
            <label>Color</label>
            <input type="text" className="form-control" value={newProduct.color} onChange={e => setNewProduct({...newProduct, color: e.target.value})} />
          </div>
          <div style={{ flex: 1, minWidth: '100px' }}>
            <label>Size</label>
            <input type="text" className="form-control" value={newProduct.size} onChange={e => setNewProduct({...newProduct, size: e.target.value})} />
          </div>
          <div style={{ flex: 2, minWidth: '200px' }}>
            <label>Product Image</label>
            <input type="file" className="form-control" onChange={e => setProductImage(e.target.files[0])} accept="image/*" style={{ padding: '0.6rem 1rem' }} />
          </div>
          <div style={{ display: 'flex', gap: '1rem', height: '45px' }}>
            <button type="submit" className="btn btn-primary">{editingProduct ? 'Update Product' : 'Add Product'}</button>
            {editingProduct && (
              <button type="button" className="btn btn-outline" onClick={() => {
                setEditingProduct(null);
                setNewProduct({ name: '', price: '', material: 'Stainless Steel', color: '', size: '' });
                setProductImage(null);
              }}>Cancel</button>
            )}
          </div>
        </form>

        <div className="glass" style={{ overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: 'rgba(255,255,255,0.05)' }}>
              <tr>
                <th style={{ padding: '1rem' }}>Image</th>
                <th style={{ padding: '1rem' }}>Name</th>
                <th style={{ padding: '1rem' }}>Price</th>
                <th style={{ padding: '1rem' }}>Color</th>
                <th style={{ padding: '1rem' }}>Size</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id} style={{ borderTop: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '1rem' }}>
                    {p.imageUrl && <img src={`http://localhost:5000${p.imageUrl}`} alt={p.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />}
                  </td>
                  <td style={{ padding: '1rem' }}>{p.name}</td>
                  <td style={{ padding: '1rem' }}>${p.price}</td>
                  <td style={{ padding: '1rem' }}>{p.color || '-'}</td>
                  <td style={{ padding: '1rem' }}>{p.size || '-'}</td>
                  <td style={{ padding: '1rem' }}>{p.isActive ? 'Active' : 'Inactive'}</td>
                  <td style={{ padding: '1rem', display: 'flex', gap: '1rem' }}>
                    <button onClick={() => initEdit(p)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>Edit</button>
                    <button onClick={() => toggleProductStatus(p._id)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>Toggle</button>
                    <button onClick={() => deleteProduct(p._id)} className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', color: '#ff6b6b' }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Orders Section */}
      <section style={{ marginBottom: '4rem' }}>
        <h2>Standard Orders</h2>
        <div className="glass" style={{ marginTop: '1rem', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: 'rgba(255,255,255,0.05)' }}>
              <tr>
                <th style={{ padding: '1rem' }}>Order ID</th>
                <th style={{ padding: '1rem' }}>User</th>
                <th style={{ padding: '1rem' }}>Product</th>
                <th style={{ padding: '1rem' }}>Qty</th>
                <th style={{ padding: '1rem' }}>WhatsApp</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id} style={{ borderTop: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '1rem' }}>{order._id}</td>
                  <td style={{ padding: '1rem' }}>{order.user?.name}</td>
                  <td style={{ padding: '1rem' }}>{order.product?.name}</td>
                  <td style={{ padding: '1rem' }}>{order.quantity}</td>
                  <td style={{ padding: '1rem' }}>
                    <a href={`https://wa.me/${order.user?.whatsappNumber}`} style={{ color: '#fff' }}>{order.user?.whatsappNumber}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Custom Design Requests</h2>
        <div className="glass" style={{ marginTop: '1rem', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: 'rgba(255,255,255,0.05)' }}>
              <tr>
                <th style={{ padding: '1rem' }}>Request ID</th>
                <th style={{ padding: '1rem' }}>User</th>
                <th style={{ padding: '1rem' }}>Instructions</th>
                <th style={{ padding: '1rem' }}>Image</th>
              </tr>
            </thead>
            <tbody>
              {customRequests.map(req => (
                <tr key={req._id} style={{ borderTop: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '1rem' }}>{req._id}</td>
                  <td style={{ padding: '1rem' }}>{req.user?.name}</td>
                  <td style={{ padding: '1rem', maxWidth: '300px' }}>{req.instructions}</td>
                  <td style={{ padding: '1rem' }}>
                    <a href={`http://localhost:5000${req.imagePath}`} target="_blank" style={{ color: '#fff' }}>View</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
