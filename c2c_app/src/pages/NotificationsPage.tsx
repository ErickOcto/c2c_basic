import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { notifications, timeAgo, type Notification } from '../data/mockData';

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [localNotifs, setLocalNotifs] = useState(notifications);

  const filtered = filter === 'all' ? localNotifs : localNotifs.filter(n => n.type === filter);
  const unreadCount = localNotifs.filter(n => !n.isRead).length;

  const markRead = (id: number) => {
    setLocalNotifs(localNotifs.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllRead = () => {
    setLocalNotifs(localNotifs.map(n => ({ ...n, isRead: true })));
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'order': return '📦';
      case 'chat': return '💬';
      case 'system': return '⚙️';
      case 'promo': return '🎉';
    }
  };

  const handleClick = (notif: Notification) => {
    markRead(notif.id);
    if (notif.type === 'order') navigate('/transactions');
    else if (notif.type === 'chat') navigate('/chat');
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 700 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', marginBottom: 4 }}>Notifications</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button className="btn btn-secondary btn-sm" onClick={markAllRead}>
              ✓ Mark all read
            </button>
          )}
        </div>

        {/* Filter */}
        <div className="tabs" style={{ marginBottom: 24, display: 'inline-flex' }}>
          {[
            { key: 'all', label: 'All' },
            { key: 'order', label: '📦 Orders' },
            { key: 'chat', label: '💬 Chat' },
            { key: 'system', label: '⚙️ System' },
            { key: 'promo', label: '🎉 Promo' },
          ].map(f => (
            <div key={f.key} className={`tab ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}>{f.label}</div>
          ))}
        </div>

        {/* Notification List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.length === 0 ? (
            <div className="glass" style={{ textAlign: 'center', padding: 60 }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔔</div>
              <h3>No notifications</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>You're all caught up!</p>
            </div>
          ) : (
            filtered.map(notif => (
              <div key={notif.id} className="card" onClick={() => handleClick(notif)}
                style={{
                  display: 'flex', gap: 16, cursor: 'pointer', alignItems: 'flex-start',
                  borderLeft: notif.isRead ? 'none' : '3px solid var(--accent-primary)',
                  background: notif.isRead ? 'var(--bg-card)' : 'rgba(102,126,234,0.05)',
                }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0,
                }}>
                  {getIcon(notif.type)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{notif.title}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{timeAgo(notif.timestamp)}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{notif.message}</p>
                </div>
                {!notif.isRead && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-primary)', flexShrink: 0, marginTop: 8 }} />}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
