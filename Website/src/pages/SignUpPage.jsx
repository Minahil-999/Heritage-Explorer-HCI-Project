import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import HeritageImage from '../components/HeritageImage.jsx';

function passwordStrength(pw) {
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (!pw) return { label: '', pct: 0, color: 'transparent' };
  if (score <= 1) return { label: 'Weak', pct: 25, color: '#9B352D' };
  if (score <= 2) return { label: 'Fair', pct: 50, color: '#AD7B2C' };
  if (score <= 3) return { label: 'Good', pct: 75, color: '#5D8070' };
  return { label: 'Strong', pct: 100, color: '#2A5B47' };
}

export default function SignUpPage() {
  const { registerUser } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const strength = useMemo(() => passwordStrength(form.password), [form.password]);

  function validate() {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.confirm !== form.password) {
      next.confirm = 'Passwords do not match.';
    }
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    setSuccessMsg('');
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = registerUser({
      name: form.name,
      email: form.email,
      password: form.password,
    });
    if (!result.ok) {
      setServerError(result.error);
      return;
    }

    setSuccessMsg('Account created successfully!');
    navigate('/favorites', { replace: true });
  }

  return (
    <div className="auth-wrap">
      <div className="container">
        <div className="auth-grid">
          <aside className="auth-visual">
            <HeritageImage file="shalimar-gardens-1.jpg" alt="Shalimar Gardens in Lahore" />
            <div className="auth-visual-content">
              <span className="eyebrow" style={{ color: 'var(--color-cream)' }}>Create Account</span>
              <h2>Begin Your Heritage Journal</h2>
              <p>
                Save favorite monuments, build personal visit itineraries, and maintain your
                reading preferences locally in your browser.
              </p>
            </div>
          </aside>

          <div className="auth-form-col">
            <h1 style={{ fontSize: '2.1rem', marginBottom: '0.35rem' }}>Sign Up</h1>
            <p style={{ color: 'var(--color-charcoal-soft)', marginBottom: '1.35rem' }}>
              Already registered?{' '}
              <Link to="/login" style={{ color: 'var(--color-terracotta)', fontWeight: 600, textDecoration: 'underline' }}>
                Log in here
              </Link>
            </p>

            {serverError && (
              <div className="alert alert-error" role="alert">
                <AlertCircle size={17} aria-hidden="true" />
                <span>{serverError}</span>
              </div>
            )}
            {successMsg && (
              <div className="alert alert-success" role="status">
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="su-name" className="form-label">Full Name *</label>
                <input
                  id="su-name"
                  type="text"
                  autoComplete="name"
                  className={`form-input ${errors.name ? 'is-invalid' : ''}`}
                  placeholder="Ayesha Khan"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="su-email" className="form-label">Email Address *</label>
                <input
                  id="su-email"
                  type="email"
                  autoComplete="email"
                  className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="su-password" className="form-label">Password *</label>
                <div className="input-with-action">
                  <input
                    id="su-password"
                    type={showPw ? 'text' : 'password'}
                    autoComplete="new-password"
                    className={`form-input ${errors.password ? 'is-invalid' : ''}`}
                    placeholder="At least 6 characters"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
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
                {form.password && (
                  <>
                    <div className="strength-track" aria-hidden="true">
                      <div className="strength-fill" style={{ width: `${strength.pct}%`, background: strength.color }} />
                    </div>
                    <span className="form-help">Strength: <strong style={{ color: strength.color }}>{strength.label}</strong></span>
                  </>
                )}
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="su-confirm" className="form-label">Confirm Password *</label>
                <div className="input-with-action">
                  <input
                    id="su-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    autoComplete="new-password"
                    className={`form-input ${errors.confirm ? 'is-invalid' : ''}`}
                    placeholder="Re-enter your password"
                    value={form.confirm}
                    onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="input-action-btn"
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    onClick={() => setShowConfirm((v) => !v)}
                  >
                    {showConfirm ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                  </button>
                </div>
                {errors.confirm && <span className="form-error">{errors.confirm}</span>}
              </div>

              <button type="submit" className="btn btn-primary btn-block btn-lg">
                Create Account
              </button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '1.25rem', marginBottom: 0, fontSize: '0.94rem', color: 'var(--color-charcoal-soft)' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: 'var(--color-terracotta)', fontWeight: 600, textDecoration: 'underline' }}>
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
