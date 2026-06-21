"use client";
import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Login() {
  const { login, register } = useContext(AuthContext);
  const router = useRouter();
  
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', whatsappNumber: '', role: 'User'
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    let success = false;
    
    if (isLogin) {
      success = await login(formData.email, formData.password);
    } else {
      success = await register(formData.name, formData.email, formData.password, formData.whatsappNumber, formData.role);
    }

    if (success) {
      // Determine route
      const user = JSON.parse(localStorage.getItem('user'));
      if (user.role === 'Admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } else {
      alert("Authentication failed. Please check credentials or email already exists.");
    }
  };

  return (
    <main className="animate-fade-in" style={{ padding: '4rem 0', maxWidth: '500px', margin: '0 auto' }}>
      <h1 className="text-metallic" style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
        {isLogin ? 'Sign In' : 'Create Account'}
      </h1>
      <p style={{ textAlign: 'center', marginBottom: '2rem', cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Don't have an account? Register here." : "Already have an account? Sign in."}
      </p>
      
      <form onSubmit={handleSubmit} className="glass" style={{ padding: '2rem' }}>
        {!isLogin && (
          <>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required={!isLogin} />
            </div>
            <div className="form-group">
              <label>WhatsApp Number</label>
              <input type="text" name="whatsappNumber" className="form-control" value={formData.whatsappNumber} onChange={handleChange} required={!isLogin} placeholder="+1234567890" />
            </div>
            <div className="form-group">
              <label>Role (Demo Use Only)</label>
              <select name="role" className="form-control" value={formData.role} onChange={handleChange}>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          </>
        )}
        
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Password</label>
          <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
        </div>
        
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
          {isLogin ? 'Sign In' : 'Register'}
        </button>
      </form>
    </main>
  );
}
