import { useState } from 'react';
import { currentUser, formatPrice } from '../data/mockData';
import { showToast } from '../components/Toast';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('personal');
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [dob, setDob] = useState('1998-03-15');
  const [gender, setGender] = useState('Male');
  const [nationality, setNationality] = useState('Indonesian');
  const [address, setAddress] = useState(currentUser.location);

  const tabs = [
    { key: 'personal', label: 'Personal Data' },
    { key: 'address', label: 'Address List' },
    { key: 'preferences', label: 'Preferences' },
    { key: 'history', label: 'Transaction History' },
  ];

  const sidebarLinks = [
    { icon: '💬', label: 'Chat', path: '/chat' },
    { icon: '⭐', label: 'Reviews', path: '/home' },
    { icon: '❤️', label: 'Wishlist', path: '/search' },
    { icon: '🏪', label: 'Favorite Stores', path: '/search' },
    { icon: '📦', label: 'Seller Dashboard', path: '/seller' },
    { icon: '⚙️', label: 'Settings', path: '/profile' },
  ];

  return (
    <div className="page">
      <div className="container" style={{ display: 'flex', gap: 24 }}>
        {/* Sidebar */}
        <div style={{ width: 260, flexShrink: 0 }}>
          <div className="glass" style={{ padding: 24, textAlign: 'center', marginBottom: 16 }}>
            <div className="nav-avatar" style={{ width: 72, height: 72, fontSize: '1.5rem', margin: '0 auto 12px' }}>
              {currentUser.initials}
            </div>
            <h3 style={{ fontSize: '1rem' }}>{currentUser.name}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>@{currentUser.username}</p>
            <div style={{ marginTop: 12, padding: '8px 12px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
              <span style={{ marginRight: 8 }}>💰</span>
              <span style={{ fontWeight: 700 }}>{formatPrice(currentUser.walletBalance)}</span>
            </div>
          </div>
          <div className="glass" style={{ padding: 12 }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '8px 12px' }}>INBOX</p>
            {sidebarLinks.slice(0, 2).map(l => (
              <div key={l.label} onClick={() => navigate(l.path)}
                style={{ padding: '10px 12px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.9rem', transition: 'background 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-glass-hover)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                {l.icon} {l.label}
              </div>
            ))}
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '8px 12px', marginTop: 8 }}>MY PROFILE</p>
            {sidebarLinks.slice(2).map(l => (
              <div key={l.label} onClick={() => navigate(l.path)}
                style={{ padding: '10px 12px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.9rem', transition: 'background 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-glass-hover)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                {l.icon} {l.label}
              </div>
            ))}
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1 }}>
          <div className="tabs" style={{ marginBottom: 24 }}>
            {tabs.map(t => (
              <div key={t.key} className={`tab ${activeTab === t.key ? 'active' : ''}`}
                onClick={() => { if (t.key === 'history') navigate('/transactions'); else setActiveTab(t.key); }}>
                {t.label}
              </div>
            ))}
          </div>

          {activeTab === 'personal' && (
            <div className="glass slide-up" style={{ padding: 32 }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: 24 }}>Profile Details</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div className="input-group"><label>Name</label><input className="input" value={name} onChange={e => setName(e.target.value)} /></div>
                <div className="input-group"><label>Date of Birth</label><input className="input" type="date" value={dob} onChange={e => setDob(e.target.value)} /></div>
                <div className="input-group"><label>Gender</label>
                  <select className="input" value={gender} onChange={e => setGender(e.target.value)}>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div className="input-group"><label>Nationality</label><input className="input" value={nationality} onChange={e => setNationality(e.target.value)} /></div>
                <div className="input-group"><label>Email</label><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
                <div className="input-group"><label>Phone</label><input className="input" value={phone} onChange={e => setPhone(e.target.value)} /></div>
                <div className="input-group" style={{ gridColumn: '1 / -1' }}><label>Main Address</label>
                  <textarea className="input" rows={2} value={address} onChange={e => setAddress(e.target.value)} style={{ resize: 'vertical' }} />
                </div>
              </div>

              <h3 style={{ fontSize: '1.1rem', marginTop: 32, marginBottom: 16 }}>Account Security</h3>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-secondary" onClick={() => showToast('Password change form would open', 'info')}>🔒 Change Password</button>
                <button className="btn btn-secondary" onClick={() => showToast('2FA settings would open', 'info')}>🔐 Two-Factor Auth</button>
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 32 }}>
                <button className="btn btn-secondary" onClick={() => showToast('Changes discarded', 'info')}>Cancel</button>
                <button className="btn btn-primary" onClick={() => showToast('Profile updated successfully!')}>💾 Save Changes</button>
              </div>
            </div>
          )}

          {activeTab === 'address' && (
            <div className="glass slide-up" style={{ padding: 32, textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>📍</div>
              <h3>Address Management</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: 8, marginBottom: 20 }}>Manage your shipping addresses here</p>
              <div className="card" style={{ textAlign: 'left', marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Home <span className="badge badge-accent" style={{ marginLeft: 8 }}>Primary</span></div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{currentUser.location}</div>
                  </div>
                  <button className="btn btn-secondary btn-sm">Edit</button>
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => showToast('Add address form would open', 'info')}>+ Add New Address</button>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="glass slide-up" style={{ padding: 32, textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: 12 }}>👕</div>
              <h3>Size Preferences</h3>
              <p style={{ color: 'var(--text-secondary)', marginTop: 8, marginBottom: 20 }}>Set your clothing sizes for better recommendations</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, maxWidth: 400, margin: '0 auto' }}>
                <div className="input-group"><label>Top Size</label><select className="input"><option>M</option><option>L</option><option>XL</option></select></div>
                <div className="input-group"><label>Bottom Size</label><select className="input"><option>32</option><option>34</option><option>36</option></select></div>
                <div className="input-group"><label>Shoe Size</label><select className="input"><option>42</option><option>43</option><option>44</option></select></div>
              </div>
              <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => showToast('Preferences saved!')}>Save Preferences</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
