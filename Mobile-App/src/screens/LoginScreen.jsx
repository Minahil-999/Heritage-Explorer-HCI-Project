import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, AlertCircle, UserRound } from 'lucide-react';
import BrandLogo from '../components/BrandLogo.jsx';
import ScreenHeader from '../components/ScreenHeader.jsx';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function LoginScreen() {
  const { loginUser, loginAsGuest } = useApp();
  const { navigate, goBack } = useNav();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const next = {};
    if (!email.trim()) next.email = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password) next.password = 'Please enter your password.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const res = loginUser({ email, password, remember });
      setSubmitting(false);
      if (!res.ok) {
        setFormError(res.error);
      }
    }, 280);
  }

  return (
    <div className="screen auth-screen">
      <ScreenHeader
        title="Log In"
        subtitle="Welcome back"
        variant="cream"
        onBack={() => goBack('welcome')}
      />

      <div className="screen-scroll auth-scroll">
        <div className="auth-brand-row">
          <BrandLogo variant="dark" size="md" />
        </div>

        <h2 className="auth-title">Sign in to your account</h2>
        <p className="auth-lead">
          Access your saved favorites, bookmarked stories, and visit itinerary.
        </p>

        {formError && (
          <div className="form-banner form-banner-error" role="alert">
            <AlertCircle size={16} aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="auth-form">
          <div className="field-group">
            <label htmlFor="login-email" className="field-label">Email Address</label>
            <div className={`input-wrap ${errors.email ? 'has-error' : ''}`}>
              <Mail size={17} className="input-icon" aria-hidden="true" />
              <input
                id="login-email"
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
            <label htmlFor="login-password" className="field-label">Password</label>
            <div className={`input-wrap ${errors.password ? 'has-error' : ''}`}>
              <Lock size={17} className="input-icon" aria-hidden="true" />
              <input
                id="login-password"
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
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
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Keep me signed in on this device</span>
          </label>

          <button
            type="submit"
            className="btn btn-primary btn-block btn-lg"
            disabled={submitting}
          >
            {submitting ? 'Signing in...' : 'Log In'}
          </button>
        </form>

        <div className="auth-footer-links">
          <p className="auth-switch">
            Don’t have an account?{' '}
            <button type="button" className="link-inline" onClick={() => navigate('signup', {}, { replace: true })}>
              Sign Up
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
