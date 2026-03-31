import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      if (email === 'test@test.com' && password === 'wrong') {
        setError('Invalid email or password.');
        setLoading(false);
      } else {
        navigate('/home');
      }
    }, 800);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg-primary)' }}>
      {/* Left - Branding */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(135deg, rgba(102,126,234,0.15) 0%, rgba(118,75,162,0.15) 100%)',
        borderRight: '1px solid var(--border-color)', padding: '48px',
      }}>
        <div style={{ textAlign: 'center', maxWidth: 420 }}>
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>♻️</div>
          <h1 style={{
            fontSize: '2.5rem', fontFamily: 'var(--font-heading)',
            background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            marginBottom: 16,
          }}>
            Give Your Items a Second Life.
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Join the C2C marketplace to buy and sell preloved items safely. Sustainable shopping starts here.
          </p>
          <div style={{ display: 'flex', gap: 32, justifyContent: 'center', marginTop: 40 }}>
            {[
              { num: '10K+', label: 'Active Users' },
              { num: '25K+', label: 'Items Listed' },
              { num: '4.8★', label: 'Avg Rating' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-primary)' }}>{s.num}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right - Login Form */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px',
      }}>
        <div className="glass" style={{ padding: 40, width: '100%', maxWidth: 420 }}>
          <h2 style={{ fontSize: '1.6rem', marginBottom: 8 }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 32, fontSize: '0.9rem' }}>
            Sign in to your C2C account
          </p>

          {error && (
            <div style={{
              padding: '10px 14px', borderRadius: 'var(--radius-md)', marginBottom: 20,
              background: 'var(--bg-danger)', color: 'var(--text-danger)', fontSize: '0.85rem',
              border: '1px solid rgba(239,68,68,0.3)',
            }}>
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="input-group">
              <label>Email</label>
              <input className="input" type="email" placeholder="Enter your email"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input className="input" type="password" placeholder="Enter your password"
                value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <a href="#" style={{ fontSize: '0.85rem' }}>Forgot Password?</a>
            </div>
            <button className="btn btn-primary btn-lg" type="submit" disabled={loading}
              style={{ width: '100%', opacity: loading ? 0.7 : 1 }}>
              {loading ? '⏳ Signing in...' : '🚀 Login'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Don't have an account? <a href="#">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
}
