import { Link, useNavigate, useLocation } from 'react-router-dom';
import { currentUser, notifications } from '../data/mockData';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const unreadCount = notifications.filter(n => !n.isRead).length;

  if (location.pathname === '/login') return null;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={() => navigate('/home')}>
          C2C Market
        </div>

        <div className="navbar-search">
          <span className="search-icon">🔍</span>
          <input
            className="input"
            type="text"
            placeholder="Search preloved items..."
            onFocus={() => navigate('/search')}
          />
        </div>

        <div className="navbar-actions">
          <Link to="/home" className="nav-icon-btn" title="Home">🏠</Link>

          <Link to="/notifications" className="nav-icon-btn" title="Notifications">
            🔔
            {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
          </Link>

          <Link to="/chat" className="nav-icon-btn" title="Chat">
            💬
            <span className="nav-badge">3</span>
          </Link>

          <Link to="/checkout" className="nav-icon-btn" title="Cart">
            🛒
            <span className="nav-badge">2</span>
          </Link>

          <div className="nav-avatar" onClick={() => navigate('/profile')} title="Profile">
            {currentUser.initials}
          </div>
        </div>
      </div>
    </nav>
  );
}
