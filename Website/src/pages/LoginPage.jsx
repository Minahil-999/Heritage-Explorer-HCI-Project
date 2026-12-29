import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, Info } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import HeritageImage from '../components/HeritageImage.jsx';

export default function LoginPage() {
  const { loginUser } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || '/favorites';
  const authNotice = location.state?.authNotice || '';

  const [email, setEmail] = useState(location.state?.registeredEmail || '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }
    const result = loginUser({ email, password, remember });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(redirectTo, { replace: true });
  }

  return (
    <div className="auth-wrap">
      <div className="container">
        <div className="auth-grid">
          <aside className="auth-visual">
            <HeritageImage file="lahore-fort-1.jpg" alt="Alamgiri Gate at Lahore Fort" />
            <div className="auth-visual-content">
              <span className="eyebrow" style={{ color: 'var(--color-cream)' }}>Welcome Back</span>
              <h2>Access Your Saved Places &amp; Plans</h2>
            </div>
          </aside>

          <div className="auth-form-col">
            <h1 style={{ fontSize: '2.1rem', marginBottom: '0.35rem' }}>Login</h1>
            <p style={{ color: 'var(--color-charcoal-soft)', marginBottom: '1.25rem' }}>
              New here?{' '}
              <Link to="/signup" style={{ color: 'var(--color-terracotta)', fontWeight: 600, textDecoration: 'underline' }}>
                Create an account
              </Link>
            </p>

            {authNotice && (
              <div className="alert alert-warning" role="status">
                <Info size={17} aria-hidden="true" style={{ flexShrink: 0 }} />
                <span>{authNotice}</span>
              </div>
            )}

            {error && (
              <div className="alert alert-error" role="alert">
                <AlertCircle size={17} aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="li-email" className="form-label">Email Address</label>
                <input
                  id="li-email"
                  type="email"
                  autoComplete="email"
                  className="form-input"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="li-password" className="form-label">Password</label>
                <div className="input-with-action">
                  <input
                    id="li-password"
                    type={showPw ? 'text' : 'password'}
                    autoComplete="current-password"
                    className="form-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="input-action-btn"
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPw((v) => !v)}
                  >
                    {showPw ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                  </button>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  Remember me on this browser
                </label>
              </div>

              <button type="submit" className="btn btn-primary btn-block btn-lg">
                Login
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.25rem', marginBottom: 0, fontSize: '0.94rem', color: 'var(--color-charcoal-soft)' }}>
              Don&apos;t have an account?{' '}
              <Link to="/signup" style={{ color: 'var(--color-terracotta)', fontWeight: 600, textDecoration: 'underline' }}>
                Create a new account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
