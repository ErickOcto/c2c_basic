import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { products, formatPrice } from '../data/mockData';
import { showToast } from '../components/Toast';

const cartItems = [products[0], products[1], products[5]];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [address, setAddress] = useState('Jl. Telekomunikasi 1, Dayeuhkolot, Bandung');

  const subtotal = cartItems.reduce((sum, p) => sum + p.price, 0);
  const shipping = 25000;
  const total = subtotal + shipping;

  const steps = ['Cart', 'Shipping', 'Payment', 'Confirm'];

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 800 }}>
        <h1 style={{ fontSize: '1.6rem', marginBottom: 24 }}>Checkout</h1>

        {/* Progress */}
        <div style={{ display: 'flex', marginBottom: 32 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%', margin: '0 auto 8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem',
                background: i + 1 <= step ? 'var(--accent-gradient)' : 'var(--bg-glass)',
                border: i + 1 <= step ? 'none' : '1px solid var(--border-color)',
                color: i + 1 <= step ? 'white' : 'var(--text-muted)',
              }}>{i + 1}</div>
              <div style={{ fontSize: '0.8rem', color: i + 1 <= step ? 'var(--text-primary)' : 'var(--text-muted)' }}>{s}</div>
            </div>
          ))}
        </div>

        {/* Step 1: Cart */}
        {step === 1 && (
          <div className="slide-up">
            <div className="glass" style={{ padding: 24, marginBottom: 20 }}>
              {cartItems.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 16, padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ width: 60, height: 60, borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>{item.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.condition} • {item.brand}</div>
                  </div>
                  <div style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{formatPrice(item.price)}</div>
                </div>
              ))}
            </div>
            <div className="glass" style={{ padding: 20, marginBottom: 20 }}>
              <div className="input-group"><label>Coupon Code</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input className="input" placeholder="Enter coupon code" style={{ flex: 1 }} />
                  <button className="btn btn-secondary">Apply</button>
                </div>
              </div>
            </div>
            <div className="glass" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, color: 'var(--text-secondary)' }}><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, color: 'var(--text-secondary)' }}><span>Shipping</span><span>{formatPrice(shipping)}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', borderTop: '1px solid var(--border-color)', paddingTop: 12 }}><span>Total</span><span style={{ color: 'var(--accent-primary)' }}>{formatPrice(total)}</span></div>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 20 }} onClick={() => setStep(2)}>Continue to Shipping →</button>
          </div>
        )}

        {/* Step 2: Shipping */}
        {step === 2 && (
          <div className="slide-up">
            <div className="glass" style={{ padding: 24 }}>
              <h3 style={{ marginBottom: 16 }}>Shipping Address</h3>
              <div className="input-group" style={{ marginBottom: 16 }}><label>Full Address</label>
                <textarea className="input" rows={3} value={address} onChange={e => setAddress(e.target.value)} style={{ resize: 'vertical' }} />
              </div>
              <div className="input-group"><label>Zip Code</label>
                <input className="input" placeholder="e.g. 40257" />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button className="btn btn-secondary btn-lg" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={() => setStep(3)}>Continue to Payment →</button>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div className="slide-up">
            <div className="glass" style={{ padding: 24 }}>
              <h3 style={{ marginBottom: 16 }}>Payment Method</h3>
              {['E-Wallet (GoPay)', 'E-Wallet (OVO)', 'Virtual Account (BCA)', 'Virtual Account (Mandiri)'].map(m => (
                <div key={m} onClick={() => setPaymentMethod(m)}
                  style={{
                    padding: '14px 16px', borderRadius: 'var(--radius-md)', marginBottom: 8, cursor: 'pointer',
                    border: `1px solid ${paymentMethod === m ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                    background: paymentMethod === m ? 'rgba(102,126,234,0.1)' : 'var(--bg-glass)',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                  <span style={{ fontWeight: 500 }}>{m}</span>
                  {paymentMethod === m && <span style={{ color: 'var(--accent-primary)' }}>✓</span>}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button className="btn btn-secondary btn-lg" onClick={() => setStep(2)}>← Back</button>
              <button className="btn btn-primary btn-lg" style={{ flex: 1 }} disabled={!paymentMethod} onClick={() => setStep(4)}>Review Order →</button>
            </div>
          </div>
        )}

        {/* Step 4: Confirm */}
        {step === 4 && (
          <div className="slide-up">
            <div className="glass" style={{ padding: 24 }}>
              <h3 style={{ marginBottom: 16 }}>Order Summary</h3>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 8 }}>📍 {address}</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 16 }}>💳 {paymentMethod}</div>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.2rem' }}>
                <span>Total</span><span style={{ color: 'var(--accent-primary)' }}>{formatPrice(total)}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button className="btn btn-secondary btn-lg" onClick={() => setStep(3)}>← Back</button>
              <button className="btn btn-primary btn-lg" style={{ flex: 1 }}
                onClick={() => { showToast('Payment successful! 🎉'); setTimeout(() => navigate('/transactions'), 1000); }}>
                ✅ Confirm Payment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
