import Link from 'next/link';

export default function Home() {
  return (
    <main className="animate-fade-in" style={{ padding: '4rem 0', textAlign: 'center' }}>
      <h1 className="text-metallic" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
        Precision Crafted.<br />Elegantly Steel.
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
        Discover our collection of premium stainless steel letters, perfect for modern businesses, homes, and custom artistic expressions.
      </p>
      
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '5rem' }}>
        <Link href="/shop" className="btn btn-primary">Browse Collection</Link>
        <Link href="/custom-order" className="btn btn-outline">Request Custom Design</Link>
      </div>

      <section style={{ textAlign: 'left' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Featured Products</h2>
        <div className="card-grid">
          {/* Mock Product 1 */}
          <div className="glass product-card">
            <div className="product-image"></div>
            <h3 className="product-title">Brushed Steel "A"</h3>
            <p className="product-price">$45.00</p>
            <Link href="/shop/1" className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }}>View Details</Link>
          </div>
          {/* Mock Product 2 */}
          <div className="glass product-card">
            <div className="product-image"></div>
            <h3 className="product-title">Polished Chrome "B"</h3>
            <p className="product-price">$55.00</p>
            <Link href="/shop/2" className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }}>View Details</Link>
          </div>
          {/* Mock Product 3 */}
          <div className="glass product-card">
            <div className="product-image"></div>
            <h3 className="product-title">Matte Black Steel "C"</h3>
            <p className="product-price">$50.00</p>
            <Link href="/shop/3" className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }}>View Details</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
