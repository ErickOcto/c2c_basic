import { useState } from 'react';
import { products, formatPrice, type Product } from '../data/mockData';
import { showToast } from '../components/Toast';

export default function SellerDashboardPage() {
  const myProducts = products.filter(p => p.sellerId === 1);
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDelete, setShowDelete] = useState<number | null>(null);
  const [newProduct, setNewProduct] = useState({ name: '', desc: '', category: '', price: '', stock: '' });

  const filtered = statusFilter === 'all' ? myProducts : myProducts.filter(p => p.status === statusFilter);
  const statusCounts = {
    all: myProducts.length,
    active: myProducts.filter(p => p.status === 'active').length,
    sold_out: myProducts.filter(p => p.status === 'sold_out').length,
    inactive: myProducts.filter(p => p.status === 'inactive').length,
  };

  const statusColor = (s: Product['status']) => {
    if (s === 'active') return 'badge-success';
    if (s === 'sold_out') return 'badge-warning';
    if (s === 'inactive') return 'badge-info';
    return 'badge-danger';
  };

  return (
    <div className="page">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', marginBottom: 4 }}>Seller Dashboard</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Manage your product listings</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowAddForm(true)}>+ Add New Product</button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
          {[
            { label: 'Total', value: statusCounts.all, icon: '📊' },
            { label: 'Active', value: statusCounts.active, icon: '✅' },
            { label: 'Sold Out', value: statusCounts.sold_out, icon: '🏷️' },
            { label: 'Inactive', value: statusCounts.inactive, icon: '⏸️' },
          ].map(s => (
            <div key={s.label} className="glass" style={{ padding: 20, textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-primary)' }}>{s.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="tabs" style={{ marginBottom: 24, display: 'inline-flex' }}>
          {(['all', 'active', 'sold_out', 'inactive'] as const).map(s => (
            <div key={s} className={`tab ${statusFilter === s ? 'active' : ''}`} onClick={() => setStatusFilter(s)}>
              {s === 'all' ? 'All' : s === 'sold_out' ? 'Sold Out' : s.charAt(0).toUpperCase() + s.slice(1)}
            </div>
          ))}
        </div>

        {/* Product List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(product => (
            <div key={product.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 64, height: 64, borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }}>
                {product.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{product.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{product.category} • Stock: {product.stock} • ⭐ {product.rating} ({product.reviewCount})</div>
              </div>
              <div style={{ fontWeight: 700, color: 'var(--accent-primary)', minWidth: 120, textAlign: 'right' }}>{formatPrice(product.price)}</div>
              <span className={`badge ${statusColor(product.status)}`}>{product.status.replace('_', ' ')}</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn-icon" title="Edit" onClick={() => showToast('Edit form would open', 'info')}>✏️</button>
                <button className="btn-icon" title="Delete" onClick={() => setShowDelete(product.id)} style={{ color: 'var(--text-danger)' }}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 560 }}>
            <div className="modal-header"><h2>Add New Product</h2><button className="btn-icon" onClick={() => setShowAddForm(false)}>✕</button></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="input-group"><label>Product Name</label><input className="input" placeholder="e.g. Vintage Levi's Jacket" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} /></div>
              <div className="input-group"><label>Description</label><textarea className="input" rows={3} placeholder="Describe condition, size, etc." value={newProduct.desc} onChange={e => setNewProduct({...newProduct, desc: e.target.value})} style={{ resize: 'vertical' }} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="input-group"><label>Category</label>
                  <select className="input" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
                    <option value="">Select...</option><option>Outerwear</option><option>Shoes</option><option>Electronics</option><option>Shirts</option><option>Bags</option>
                  </select>
                </div>
                <div className="input-group"><label>Price (Rp)</label><input className="input" type="number" placeholder="350000" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} /></div>
              </div>
              <div className="input-group"><label>Stock</label><input className="input" type="number" placeholder="1" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} /></div>
              <div className="input-group"><label>Product Images</label>
                <div style={{ padding: 32, border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-md)', textAlign: 'center', color: 'var(--text-muted)', cursor: 'pointer' }}
                  onClick={() => showToast('Image upload would open', 'info')}>
                  📸 Click to upload images (JPG/PNG, max 5MB)
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setShowAddForm(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={() => { setShowAddForm(false); showToast('Product added successfully! 🎉'); }}>Save Listing</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {showDelete && (
        <div className="modal-overlay" onClick={() => setShowDelete(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 400 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>⚠️</div>
              <h2 style={{ marginBottom: 8 }}>Delete Product?</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>This action cannot be undone.</p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <button className="btn btn-secondary" onClick={() => setShowDelete(null)}>Cancel</button>
                <button className="btn btn-danger" onClick={() => { setShowDelete(null); showToast('Product deleted', 'error'); }}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
