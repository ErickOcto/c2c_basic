import { useState } from 'react';
import { orders, getProduct, getUser, formatPrice, timeAgo, type Order } from '../data/mockData';
import { showToast } from '../components/Toast';

export default function TransactionsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [localOrders, setLocalOrders] = useState(orders);

  const tabs = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'paid', label: 'Paid' },
    { key: 'processing', label: 'Processing' },
    { key: 'shipped', label: 'Shipped' },
    { key: 'delivered', label: 'Delivered' },
    { key: 'cancelled', label: 'Cancelled' },
  ];

  const filtered = activeTab === 'all' ? localOrders : localOrders.filter(o => o.status === activeTab);

  const statusColor = (s: Order['status']) => {
    switch (s) {
      case 'pending': return 'badge-warning';
      case 'paid': return 'badge-info';
      case 'processing': return 'badge-accent';
      case 'shipped': return 'badge-info';
      case 'delivered': return 'badge-success';
      case 'cancelled': return 'badge-danger';
    }
  };

  const statusIcon = (s: Order['status']) => {
    switch (s) {
      case 'pending': return '⏳';
      case 'paid': return '✅';
      case 'processing': return '📦';
      case 'shipped': return '🚚';
      case 'delivered': return '🎉';
      case 'cancelled': return '❌';
    }
  };

  const handleAccept = (id: number) => {
    setLocalOrders(localOrders.map(o => o.id === id ? { ...o, status: 'processing' as const } : o));
    showToast('Order accepted! Prepare for packing.');
  };

  const handleDecline = (id: number) => {
    setLocalOrders(localOrders.map(o => o.id === id ? { ...o, status: 'cancelled' as const } : o));
    showToast('Order declined.', 'error');
  };

  const handleShip = (id: number) => {
    setLocalOrders(localOrders.map(o => o.id === id ? { ...o, status: 'shipped' as const, trackingNumber: `JNE-${Date.now()}` } : o));
    showToast('Order marked as shipped! 🚚');
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 800 }}>
        <div className="page-header">
          <h1>Transaction History</h1>
          <p>Manage your orders and sales</p>
        </div>

        {/* Tabs */}
        <div style={{ overflowX: 'auto', marginBottom: 24, paddingBottom: 4 }}>
          <div className="tabs" style={{ display: 'inline-flex', minWidth: 'max-content' }}>
            {tabs.map(t => (
              <div key={t.key} className={`tab ${activeTab === t.key ? 'active' : ''}`}
                onClick={() => setActiveTab(t.key)}>
                {t.label}
              </div>
            ))}
          </div>
        </div>

        {/* Orders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.length === 0 ? (
            <div className="glass" style={{ textAlign: 'center', padding: 60 }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>📋</div>
              <h3>No transactions</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>No orders in this category yet.</p>
            </div>
          ) : (
            filtered.map(order => {
              const product = getProduct(order.productId);
              const buyer = getUser(order.buyerId);
              return (
                <div key={order.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Order #{order.id} • {timeAgo(order.createdAt)}</span>
                    <span className={`badge ${statusColor(order.status)}`}>
                      {statusIcon(order.status)} {order.status}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>
                      {product?.emoji || '📦'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, marginBottom: 4 }}>{product?.name || 'Unknown Product'}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Buyer: {buyer?.name || 'Unknown'} • {order.paymentMethod}
                      </div>
                      {order.trackingNumber && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-accent)', marginTop: 4 }}>
                          📦 Tracking: {order.trackingNumber}
                        </div>
                      )}
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, color: 'var(--accent-primary)', marginBottom: 4 }}>{formatPrice(order.totalAmount)}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>+{formatPrice(order.shippingCost)} shipping</div>
                    </div>
                  </div>

                  {/* Actions */}
                  {order.status === 'pending' && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 16, justifyContent: 'flex-end' }}>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDecline(order.id)}>Decline</button>
                      <button className="btn btn-primary btn-sm" onClick={() => handleAccept(order.id)}>Accept Order</button>
                    </div>
                  )}
                  {order.status === 'processing' && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 16, justifyContent: 'flex-end' }}>
                      <button className="btn btn-primary btn-sm" onClick={() => handleShip(order.id)}>📦 Finish Packing & Ship</button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
