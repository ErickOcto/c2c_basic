import { useNavigate } from 'react-router-dom';
import { products, categories, formatPrice } from '../data/mockData';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        {/* Hero */}
        <div className="slide-up" style={{
          background: 'linear-gradient(135deg, rgba(102,126,234,0.12) 0%, rgba(118,75,162,0.12) 100%)',
          borderRadius: 'var(--radius-xl)', padding: '48px', marginBottom: 40,
          border: '1px solid var(--border-color)', textAlign: 'center',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>♻️</div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: 12 }}>Discover Preloved Treasures</h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto 24px', fontSize: '1.05rem' }}>
            Buy and sell second-hand items with confidence. Quality finds at great prices.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/search')}>
              🔍 Browse Items
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/seller')}>
              📦 Start Selling
            </button>
          </div>
        </div>

        {/* Categories */}
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: 20 }}>Browse Categories</h2>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12,
          }}>
            {categories.map(cat => (
              <div key={cat.name} className="card" onClick={() => navigate('/search')}
                style={{ textAlign: 'center', cursor: 'pointer', padding: '20px 12px' }}>
                <div style={{ fontSize: '2rem', marginBottom: 8 }}>{cat.emoji}</div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>{cat.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{cat.count} items</div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ fontSize: '1.4rem' }}>Featured Items</h2>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/search')}>
              View All →
            </button>
          </div>
          <div className="product-grid">
            {products.filter(p => p.status === 'active').slice(0, 8).map(product => (
              <div key={product.id} className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
                <div className="product-card-img">
                  <span>{product.emoji}</span>
                </div>
                <div className="product-card-body">
                  <div className="product-card-title">{product.name}</div>
                  <div className="product-card-price">{formatPrice(product.price)}</div>
                  <div className="product-card-meta">
                    <span style={{ textDecoration: 'line-through' }}>{formatPrice(product.originalPrice)}</span>
                    <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                    </span>
                  </div>
                  <div className="product-card-meta" style={{ marginTop: 8 }}>
                    <span>⭐ {product.rating}</span>
                    <span>•</span>
                    <span>{product.condition}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Banner */}
        <div className="glass" style={{
          display: 'flex', justifyContent: 'space-around', padding: '32px', marginBottom: 40,
          textAlign: 'center', flexWrap: 'wrap', gap: 20,
        }}>
          {[
            { icon: '🛡️', title: 'Secure Transactions', desc: 'Protected payments' },
            { icon: '✅', title: 'Verified Sellers', desc: 'Trusted community' },
            { icon: '🚚', title: 'Tracked Shipping', desc: 'Real-time updates' },
            { icon: '💬', title: 'Direct Chat', desc: 'Talk to sellers' },
          ].map(f => (
            <div key={f.title} style={{ flex: '1 1 140px' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
