import React, { useState } from 'react';
import {
  ChevronLeft,
  UserRound,
  LogOut,
  ChevronRight,
  Calendar,
  Landmark,
  BookOpen,
  Settings,
  Info,
  Pencil,
  Check,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function ProfileScreen() {
  const {
    currentUser,
    isGuest,
    favorites,
    savedStories,
    plans,
    logoutUser,
    updateProfile,
    requestConfirm,
  } = useApp();
  const { navigate, goBack } = useNav();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [editError, setEditError] = useState('');

  const initial = (currentUser?.name || 'G').trim().charAt(0).toUpperCase();

  function saveEdit(e) {
    e.preventDefault();
    setEditError('');
    if (!name.trim() || name.trim().length < 2) {
      setEditError('Please enter a valid name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEditError('Please enter a valid email address.');
      return;
    }
    const res = updateProfile({ name, email });
    if (!res.ok) {
      setEditError(res.error);
      return;
    }
    setEditing(false);
  }

  function handleLogout() {
    requestConfirm({
      title: isGuest ? 'Exit Guest Mode?' : 'Sign Out?',
      message: isGuest
        ? 'You will return to the Welcome screen where you can log in or create an account.'
        : 'You can sign back in anytime. Your saved favorites and visit plans stay on this device.',
      confirmLabel: isGuest ? 'Exit Guest Mode' : 'Sign Out',
      danger: false,
      onConfirm: logoutUser,
    });
  }

  return (
    <div className="screen">
      <header className="profile-header">
        <div className="profile-topbar-row">
          <div className="screen-header-left">
            <button
              type="button"
              className="header-back-btn header-back-btn-navy"
              aria-label="Go back"
              onClick={() => goBack('home')}
            >
              <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <h1 className="explore-title">Profile &amp; Settings</h1>
          </div>
        </div>

        <div className="profile-hero-row">
          <div className="profile-avatar">
            {isGuest ? <UserRound size={28} strokeWidth={2} /> : initial}
          </div>
          <div className="profile-meta">
            <div className="profile-name-row">
              <h1>{isGuest ? 'Guest User' : currentUser?.name}</h1>
              {!isGuest && (
                <button
                  type="button"
                  className="profile-edit-btn"
                  aria-label="Edit profile"
                  onClick={() => {
                    setName(currentUser?.name || '');
                    setEmail(currentUser?.email || '');
                    setEditError('');
                    setEditing((v) => !v);
                  }}
                >
                  <Pencil size={14} />
                </button>
              )}
            </div>
            <span className={`account-badge ${isGuest ? 'is-guest' : 'is-member'}`}>
              {isGuest ? 'Guest Account' : 'Registered Member'}
            </span>
            {!isGuest && <p className="profile-email">{currentUser?.email}</p>}
          </div>
        </div>

        {/* Stats Row */}
        <div className="profile-stats">
          <button type="button" onClick={() => navigate('favorites')}>
            <strong>{favorites.length}</strong>
            <span>Favorites</span>
          </button>
          <button type="button" onClick={() => navigate('favorites')}>
            <strong>{savedStories.length}</strong>
            <span>Stories</span>
          </button>
          <button type="button" onClick={() => navigate('planner')}>
            <strong>{plans.length}</strong>
            <span>Visit Plans</span>
          </button>
        </div>
      </header>

      <div className="screen-scroll screen-padded">
        {/* Inline Edit Profile Form for Members */}
        {editing && !isGuest && (
          <section className="panel-card" style={{ marginBottom: 16 }}>
            <div className="panel-head-row">
              <h2 className="panel-title">Edit Profile</h2>
              <button type="button" className="mini-icon-btn" onClick={() => setEditing(false)}>
                <X size={16} />
              </button>
            </div>
            {editError && <div className="form-banner form-banner-error">{editError}</div>}
            <form onSubmit={saveEdit} className="planner-form">
              <div className="field-group">
                <label className="field-label" htmlFor="pf-name">Full Name</label>
                <input
                  id="pf-name"
                  className="mobile-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="pf-email">Email</label>
                <input
                  id="pf-email"
                  type="email"
                  className="mobile-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                <Check size={15} /> Save Profile
              </button>
            </form>
          </section>
        )}

        {/* Guest Mode Upgrade Info Card */}
        {isGuest && (
          <div className="guest-info-card">
            <strong>You are browsing as Guest User</strong>
            <p>
              Explore freely! Exit Guest Mode anytime to log in or create your own Heritage Explorer account.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={logoutUser}
            >
              Exit Guest Mode &amp; Sign In
            </button>
          </div>
        )}

        {/* Menu List */}
        <section className="menu-group">
          <span className="menu-group-label">Heritage Tools</span>
          <div className="menu-card">
            <button type="button" className="menu-row" onClick={() => navigate('planner')}>
              <span className="menu-icon navy"><Calendar size={18} /></span>
              <span className="menu-label">
                <strong>Visit Planner</strong>
                <span>Schedule trips &amp; itinerary notes</span>
              </span>
              <ChevronRight size={18} className="menu-arrow" />
            </button>

            <button type="button" className="menu-row" onClick={() => navigate('tour')}>
              <span className="menu-icon terra"><Landmark size={18} /></span>
              <span className="menu-label">
                <strong>Virtual Museum Tour</strong>
                <span>Taxila, Lahore &amp; Lok Virsa galleries</span>
              </span>
              <ChevronRight size={18} className="menu-arrow" />
            </button>

            <button type="button" className="menu-row" onClick={() => navigate('stories')}>
              <span className="menu-icon navy"><BookOpen size={18} /></span>
              <span className="menu-label">
                <strong>Historical Stories</strong>
                <span>Curated essays &amp; Pakistan timeline</span>
              </span>
              <ChevronRight size={18} className="menu-arrow" />
            </button>
          </div>
        </section>

        <section className="menu-group">
          <span className="menu-group-label">Preferences</span>
          <div className="menu-card">
            <button type="button" className="menu-row" onClick={() => navigate('settings')}>
              <span className="menu-icon terra"><Settings size={18} /></span>
              <span className="menu-label">
                <strong>Settings &amp; Accessibility</strong>
                <span>Text size, display &amp; local data</span>
              </span>
              <ChevronRight size={18} className="menu-arrow" />
            </button>

            <button type="button" className="menu-row" onClick={() => navigate('about')}>
              <span className="menu-icon navy"><Info size={18} /></span>
              <span className="menu-label">
                <strong>About Heritage Explorer</strong>
                <span>Branding, mission &amp; photo credits</span>
              </span>
              <ChevronRight size={18} className="menu-arrow" />
            </button>
          </div>
        </section>

        <button
          type="button"
          className="btn-logout-row"
          onClick={handleLogout}
        >
          <LogOut size={18} aria-hidden="true" />
          <span>{isGuest ? 'Exit Guest Mode' : 'Sign Out'}</span>
        </button>

        <p className="profile-version">Heritage Explorer Mobile &bull; v1.0.0</p>
      </div>
    </div>
  );
}
