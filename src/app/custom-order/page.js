"use client";
import { useState } from 'react';

export default function CustomOrder() {
  const [instructions, setInstructions] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!whatsapp || !instructions || !file) return alert('Please fill all fields and upload a design.');

    // In a real app, we'd send formData to backend via POST /api/custom-orders
    // Here we will simulate the WhatsApp redirect for the custom order
    const message = `Hello Admin! I have submitted a CUSTOM ORDER.
Instructions: ${instructions}
My WhatsApp: ${whatsapp}
(I have uploaded the design on the platform)

Please contact me back!`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/1234567890?text=${encodedMessage}`, '_blank');
  };

  return (
    <main className="animate-fade-in" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="text-metallic" style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>Custom Design Request</h1>
      <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '3rem' }}>
        Upload your custom design, logo, or font style, and we will craft it into premium steel.
      </p>

      <form onSubmit={handleSubmit} className="glass" style={{ padding: '3rem' }}>
        <div className="form-group">
          <label>Upload Reference Design (Image/PDF)</label>
          <input 
            type="file" 
            className="form-control" 
            onChange={e => setFile(e.target.files[0])} 
            required 
            style={{ background: 'transparent', border: '1px dashed var(--border-light)', padding: '2rem 1rem' }}
          />
        </div>

        <div className="form-group">
          <label>Manufacturing Instructions & Dimensions</label>
          <textarea 
            className="form-control" 
            rows="5" 
            value={instructions}
            onChange={e => setInstructions(e.target.value)}
            placeholder="e.g., I need this logo to be 24 inches wide, brushed stainless steel..."
            required
          ></textarea>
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

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }}>
          Submit Custom Request
        </button>
      </form>
    </main>
  );
}
