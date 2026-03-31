import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products, reviews, getUser, formatPrice } from '../data/mockData';
import { showToast } from '../components/Toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));
  const seller = product ? getUser(product.sellerId) : undefined;
  const productReviews = reviews.filter(r => r.productId === Number(id));
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [showReport, setShowReport] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportDesc, setReportDesc] = useState('');
  const [wishlisted, setWishlisted] = useState(false);

  if (!product) return (
    <div className="page"><div className="container" style={{ textAlign: 'center', paddingTop: 100 }}>
      <h2>Product not found</h2>
      <button className="btn btn-primary" onClick={() => navigate('/search')} style={{ marginTop: 20 }}>Browse Items</button>
    </div></div>
  );

  return (
    <div className="page">
      <div className="container">
        <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 20 }}>
          ← Back
        </button>

        <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
          {/* Image */}
          <div style={{ flex: '1 1 400px' }}>
            <div className="glass" style={{
              aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '8rem', borderRadius: 'var(--radius-xl)',
            }}>
              {product.emoji}
            </div>
          </div>

          {/* Info */}
          <div style={{ flex: '1 1 400px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <span className="badge badge-accent" style={{ marginBottom: 8 }}>{product.condition}</span>
                <h1 style={{ fontSize: '1.6rem', marginTop: 8 }}>{product.name}</h1>
              </div>
              <button className="btn-icon" onClick={() => { setWishlisted(!wishlisted); showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist!'); }}
                style={{ fontSize: '1.2rem' }}>
                {wishlisted ? '❤️' : '🤍'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 20 }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-primary)' }}>{formatPrice(product.price)}</span>
              <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)' }}>{formatPrice(product.originalPrice)}</span>
              <span className="badge badge-success">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>
            </div>

            <p style={{ color: 'var(--text-secondary)', marginBottom: 24, lineHeight: 1.7 }}>{product.description}</p>

            {/* Size */}
            {product.size.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 8 }}>Size</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {product.size.map(s => (
                    <button key={s} className={`btn btn-sm ${selectedSize === s ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setSelectedSize(s)}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Color */}
            {product.colors.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: 8 }}>Color</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  {product.colors.map(c => (
                    <button key={c} className={`btn btn-sm ${selectedColor === c ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setSelectedColor(c)}>{c}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
              <button className="btn btn-primary btn-lg" style={{ flex: 1 }}
                onClick={() => { showToast('Added to cart!'); navigate('/checkout'); }}>
                🛒 Add to Cart
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => navigate('/chat')}>
                💬 Chat Seller
              </button>
            </div>

            {/* Seller Info */}
            {seller && (
              <div className="glass" style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div className="nav-avatar" style={{ width: 44, height: 44, fontSize: '1rem' }}>{seller.initials}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{seller.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>📍 {seller.location} • ⭐ {seller.rating}</div>
                </div>
                <button className="btn btn-secondary btn-sm">+ Follow</button>
              </div>
            )}

            <button className="btn btn-danger btn-sm" onClick={() => setShowReport(true)}>
              🚩 Report Product
            </button>
          </div>
        </div>

        {/* Reviews */}
        <div style={{ marginTop: 48 }}>
          <h2 style={{ fontSize: '1.3rem', marginBottom: 20 }}>Reviews ({productReviews.length})</h2>
          {productReviews.length > 0 ? productReviews.map(r => {
            const reviewer = getUser(r.userId);
            return (
              <div key={r.id} className="card" style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div className="nav-avatar" style={{ width: 36, height: 36, fontSize: '0.8rem', flexShrink: 0 }}>
                    {reviewer?.initials}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{reviewer?.name}</div>
                    <div style={{ fontSize: '0.85rem', marginBottom: 8 }}>{'⭐'.repeat(r.rating)} <span style={{ color: 'var(--text-muted)' }}>• {r.date}</span></div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{r.comment}</p>
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="glass" style={{ textAlign: 'center', padding: 40 }}>
              <p style={{ color: 'var(--text-muted)' }}>No reviews yet for this product.</p>
            </div>
          )}
        </div>
      </div>

      {/* Report Modal */}
      {showReport && (
        <div className="modal-overlay" onClick={() => setShowReport(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>🚩 Report This Product?</h2>
              <button className="btn-icon" onClick={() => setShowReport(false)}>✕</button>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: '0.9rem' }}>
              Please fill the form and our admin will check it ASAP.
            </p>
            <div className="input-group" style={{ marginBottom: 16 }}>
              <label>Why?</label>
              <select className="input" value={reportReason} onChange={e => setReportReason(e.target.value)}>
                <option value="">Select a reason...</option>
                <option value="prohibited">Prohibited item</option>
                <option value="misleading">Misleading description</option>
                <option value="counterfeit">Counterfeit product</option>
                <option value="scam">Suspected scam</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="input-group" style={{ marginBottom: 24 }}>
              <label>Description</label>
              <textarea className="input" rows={3} placeholder="Describe the issue..."
                value={reportDesc} onChange={e => setReportDesc(e.target.value)}
                style={{ resize: 'vertical' }} />
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setShowReport(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => { setShowReport(false); showToast('Report submitted successfully', 'info'); }}>
                Send Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
