"use client";
import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function UserDashboard() {
  const { user } = useContext(AuthContext);
  const router = useRouter();
  
  const [orders, setOrders] = useState([]);
  const [customOrders, setCustomOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [ordersRes, customRes] = await Promise.all([
          axios.get('http://localhost:5000/api/orders/myorders'),
          axios.get('http://localhost:5000/api/custom-orders/my')
        ]);
        setOrders(ordersRes.data);
        setCustomOrders(customRes.data);
      } catch (err) {
        console.error('Error fetching dashboard data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Loading...</div>;

  return (
    <main className="animate-fade-in" style={{ padding: '2rem 0' }}>
      <h1 className="text-metallic" style={{ fontSize: '3rem', marginBottom: '1rem' }}>My Dashboard</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Welcome back, {user?.name}</p>

      <section style={{ marginBottom: '4rem' }}>
        <h2>My Standard Orders</h2>
        <div className="glass" style={{ marginTop: '1rem', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: 'rgba(255,255,255,0.05)' }}>
              <tr>
                <th style={{ padding: '1rem' }}>Order ID</th>
                <th style={{ padding: '1rem' }}>Product</th>
                <th style={{ padding: '1rem' }}>Qty</th>
                <th style={{ padding: '1rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan="4" style={{ padding: '1rem', textAlign: 'center' }}>No orders found.</td></tr>
              ) : (
                orders.map(order => (
                  <tr key={order._id} style={{ borderTop: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem' }}>{order._id}</td>
                    <td style={{ padding: '1rem' }}>{order.product?.name || 'Unknown'}</td>
                    <td style={{ padding: '1rem' }}>{order.quantity}</td>
                    <td style={{ padding: '1rem' }}>{order.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>My Custom Design Requests</h2>
        <div className="glass" style={{ marginTop: '1rem', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: 'rgba(255,255,255,0.05)' }}>
              <tr>
                <th style={{ padding: '1rem' }}>Request ID</th>
                <th style={{ padding: '1rem' }}>Instructions</th>
                <th style={{ padding: '1rem' }}>Image</th>
                <th style={{ padding: '1rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {customOrders.length === 0 ? (
                <tr><td colSpan="4" style={{ padding: '1rem', textAlign: 'center' }}>No custom requests found.</td></tr>
              ) : (
                customOrders.map(req => (
                  <tr key={req._id} style={{ borderTop: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem' }}>{req._id}</td>
                    <td style={{ padding: '1rem', maxWidth: '300px' }}>{req.instructions}</td>
                    <td style={{ padding: '1rem' }}>
                      <a href={`http://localhost:5000${req.imagePath}`} target="_blank" style={{ color: '#fff' }}>View Image</a>
                    </td>
                    <td style={{ padding: '1rem' }}>{req.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
