"use client";
import Link from 'next/link';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <Link href="/" className="navbar-brand text-metallic">Steel Letters</Link>
      <div className="nav-links">
        <Link href="/shop">Shop</Link>
        <Link href="/custom-order">Custom Order</Link>
        
        {user ? (
          <>
            {user.role === 'Admin' ? (
              <Link href="/admin">Admin Panel</Link>
            ) : (
              <Link href="/dashboard">Dashboard</Link>
            )}
            <button onClick={logout} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>Logout</button>
          </>
        ) : (
          <Link href="/login" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>Login</Link>
        )}
      </div>
    </nav>
  );
}
