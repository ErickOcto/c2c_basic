import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { products, categories, formatPrice } from '../data/mockData';

export default function SearchPage() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('relevance');
  const [condition, setCondition] = useState('All');

  const filtered = products
    .filter(p => p.status === 'active')
    .filter(p => !keyword || p.name.toLowerCase().includes(keyword.toLowerCase()))
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .filter(p => condition === 'All' || p.condition === condition)
    .sort((a, b) => {
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'price_high') return b.price - a.price;
      if (sortBy === 'newest') return b.id - a.id;
      return b.rating - a.rating;
    });

  return (
    <div className="page">
      <div className="container">
        {/* Search Bar */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            <input className="input" style={{ flex: 1, borderRadius: 'var(--radius-full)', paddingLeft: 20 }}
              type="text" placeholder="🔍 Search for preloved items..."
              value={keyword} onChange={e => setKeyword(e.target.value)} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 24 }}>
          {/* Filters Sidebar */}
          <div style={{ width: 220, flexShrink: 0 }}>
            <div className="glass" style={{ padding: 20 }}>
              <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>Filters</h3>

              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500, display: 'block', marginBottom: 8 }}>Category</label>
                {['All', ...categories.map(c => c.name)].map(cat => (
                  <div key={cat} onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '6px 10px', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                      marginBottom: 2, fontSize: '0.85rem',
                      background: selectedCategory === cat ? 'rgba(102,126,234,0.15)' : 'transparent',
                      color: selectedCategory === cat ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    }}>
                    {cat}
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500, display: 'block', marginBottom: 8 }}>Condition</label>
                {['All', 'Like New', 'Very Good', 'Good', 'Fair'].map(c => (
                  <div key={c} onClick={() => setCondition(c)}
                    style={{
                      padding: '6px 10px', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                      marginBottom: 2, fontSize: '0.85rem',
                      background: condition === c ? 'rgba(102,126,234,0.15)' : 'transparent',
                      color: condition === c ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    }}>
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <span style={{ fontWeight: 600 }}>{keyword ? `"${keyword}" ` : ''}</span>
                <span style={{ color: 'var(--text-muted)' }}>({filtered.length} result{filtered.length !== 1 ? 's' : ''})</span>
              </div>
              <select className="input" style={{ width: 160, padding: '6px 10px', fontSize: '0.85rem' }}
                value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="relevance">Relevance</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="glass" style={{ textAlign: 'center', padding: 60 }}>
                <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
                <h3 style={{ marginBottom: 8 }}>No results found</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>Try different keywords or adjust your filters</p>
                <button className="btn btn-secondary" onClick={() => { setKeyword(''); setSelectedCategory('All'); setCondition('All'); }}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filtered.map(product => (
                  <div key={product.id} className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
                    <div className="product-card-img"><span>{product.emoji}</span></div>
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
                        <span>•</span>
                        <span>{product.brand}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
