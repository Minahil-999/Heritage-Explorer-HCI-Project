import React, { useState, useMemo } from 'react';
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, UserRound, CheckCircle2 } from 'lucide-react';
import BrandLogo from '../components/BrandLogo.jsx';
import ScreenHeader from '../components/ScreenHeader.jsx';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

function getStrength(pw) {
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score += 1;
  if (!pw) return { score: 0, label: '', color: '#E5DED2' };
  if (score <= 1) return { score: 1, label: 'Weak', color: '#9B352D' };
  if (score === 2) return { score: 2, label: 'Fair', color: '#B0721F' };
  if (score === 3) return { score: 3, label: 'Good', color: '#3B6E59' };
  return { score: 4, label: 'Strong', color: '#2A5B47' };
}

export default function SignUpScreen() {
  const { registerUser, loginAsGuest } = useApp();
  const { navigate, goBack } = useNav();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const strength = useMemo(() => getStrength(password), [password]);

  function validate() {
    const next = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters long.';
    }
    if (!confirmPassword) {
      next.confirmPassword = 'Please confirm your password.';
    } else if (confirmPassword !== password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const res = registerUser({ name, email, password });
      setSubmitting(false);
      if (!res.ok) {
        setFormError(res.error);
      }
    }, 300);
  }

  return (
    <div className="screen auth-screen">
      <ScreenHeader
        title="Sign Up"
        subtitle="Create free account"
        variant="cream"
        onBack={() => goBack('welcome')}
      />

      <div className="screen-scroll auth-scroll">
        <div className="auth-brand-row">
          <BrandLogo variant="dark" size="md" />
        </div>

        <h2 className="auth-title">Create your account</h2>
        <p className="auth-lead">
          Save heritage destinations, read historical stories, and plan visits locally on your device.
        </p>

        {formError && (
          <div className="form-banner form-banner-error" role="alert">
            <AlertCircle size={16} aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="auth-form">
          <div className="field-group">
            <label htmlFor="su-name" className="field-label">Full Name</label>
            <div className={`input-wrap ${errors.name ? 'has-error' : ''}`}>
              <User size={17} className="input-icon" aria-hidden="true" />
              <input
                id="su-name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Ayesha Khan"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                }}
              />
            </div>
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="su-email" className="field-label">Email Address</label>
            <div className={`input-wrap ${errors.email ? 'has-error' : ''}`}>
              <Mail size={17} className="input-icon" aria-hidden="true" />
              <input
                id="su-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                }}
              />
            </div>
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="su-pass" className="field-label">Password</label>
            <div className={`input-wrap ${errors.password ? 'has-error' : ''}`}>
              <Lock size={17} className="input-icon" aria-hidden="true" />
              <input
                id="su-pass"
                type={showPass ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((p) => ({ ...p, password: '' }));
                }}
              />
              <button
                type="button"
                className="input-eye-btn"
                aria-label={showPass ? 'Hide password' : 'Show password'}
                onClick={() => setShowPass((v) => !v)}
              >
                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {password && (
              <div className="strength-meter" aria-live="polite">
                <div className="strength-bars">
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={n}
                      style={{
                        background: n <= strength.score ? strength.color : '#E5DED2',
                      }}
                    />
                  ))}
                </div>
                <span className="strength-label" style={{ color: strength.color }}>
                  {strength.label}
                </span>
              </div>
            )}
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="su-confirm" className="field-label">Confirm Password</label>
            <div className={`input-wrap ${errors.confirmPassword ? 'has-error' : ''}`}>
              <Lock size={17} className="input-icon" aria-hidden="true" />
              <input
                id="su-confirm"
                type={showConfirm ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: '' }));
                }}
              />
              <button
                type="button"
                className="input-eye-btn"
                aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                onClick={() => setShowConfirm((v) => !v)}
              >
                {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {confirmPassword && confirmPassword === password && !errors.confirmPassword && (
              <span className="field-hint-ok">
                <CheckCircle2 size={13} aria-hidden="true" /> Passwords match
              </span>
            )}
            {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block btn-lg"
            disabled={submitting}
          >
            {submitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer-links">
          <p className="auth-switch">
            Already have an account?{' '}
            <button type="button" className="link-inline" onClick={() => navigate('login', {}, { replace: true })}>
              Log In
            </button>
          </p>

          <button type="button" className="btn-guest-link" onClick={loginAsGuest}>
            <UserRound size={15} strokeWidth={2.1} aria-hidden="true" />
            <span>Continue as Guest</span>
          </button>
        </div>
      </div>
    </div>
  );
}
