import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, Mail, User } from 'lucide-react';

export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [signedInUser, setSignedInUser] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSignedInUser(form.name.trim() || form.email.split('@')[0] || 'Food Lover');
  };

  return (
    <div>
      <section className="dd-page-banner">
        <div className="container">
          <span className="dd-pill-badge">DelishDrop Account</span>
          <h1 className="dd-page-banner__title">
            {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
          </h1>
          <p className="dd-page-banner__sub">
            Frontend-only member experience for faster reorders and saved favorites.
          </p>
        </div>
      </section>

      <section className="dd-section dd-section--surface">
        <div className="container">
          <div className="dd-auth-card">
            {signedInUser ? (
              <div className="dd-auth-success">
                <CheckCircle2 size={42} color="#0E4D36" style={{ marginInline: 'auto' }} />
                <h2>Hello, {signedInUser}!</h2>
                <p>
                  You are signed in (frontend preview mode). Ready to explore today’s
                  flash deals and fresh picks?
                </p>
                <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/menu" className="dd-btn dd-btn--green">
                    Browse Menu
                  </Link>
                  <button
                    type="button"
                    className="dd-btn dd-btn--outline-green"
                    onClick={() => setSignedInUser(null)}
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="dd-auth-tabs">
                  <button
                    type="button"
                    className={mode === 'login' ? 'active' : ''}
                    onClick={() => setMode('login')}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    className={mode === 'signup' ? 'active' : ''}
                    onClick={() => setMode('signup')}
                  >
                    Sign Up
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="dd-auth-form">
                  {mode === 'signup' && (
                    <div className="dd-field">
                      <label htmlFor="auth-name">Full Name</label>
                      <div className="dd-input-icon">
                        <User size={16} />
                        <input
                          id="auth-name"
                          type="text"
                          required
                          placeholder="Maya Lin"
                          value={form.name}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, name: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                  )}

                  <div className="dd-field">
                    <label htmlFor="auth-email">Email Address</label>
                    <div className="dd-input-icon">
                      <Mail size={16} />
                      <input
                        id="auth-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="dd-field">
                    <label htmlFor="auth-pass">Password</label>
                    <div className="dd-input-icon">
                      <Lock size={16} />
                      <input
                        id="auth-pass"
                        type="password"
                        required
                        placeholder="••••••••"
                        value={form.password}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, password: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="dd-btn dd-btn--green"
                    style={{ width: '100%', marginTop: '0.5rem' }}
                  >
                    {mode === 'login' ? 'Login to DelishDrop' : 'Create Free Account'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
