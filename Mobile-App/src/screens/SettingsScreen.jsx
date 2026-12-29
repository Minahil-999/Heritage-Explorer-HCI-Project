import React from 'react';
import { Type, Contrast, Bell, Trash2, ShieldCheck } from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader.jsx';
import BrandLogo from '../components/BrandLogo.jsx';
import { useApp } from '../context/AppContext.jsx';

export function SettingsScreen() {
  const { settings, updateSetting, resetLocalData, favorites, savedStories, plans, requestConfirm } =
    useApp();

  return (
    <div className="screen">
      <ScreenHeader
        title="Settings"
        subtitle="Preferences & accessibility"
        variant="navy"
        backFallback="profile"
      />

      <div className="screen-scroll screen-padded">
        <section className="menu-group">
          <span className="menu-group-label">Display &amp; Readability</span>
          <div className="menu-card">
            <div className="toggle-row">
              <span className="menu-icon navy"><Type size={18} /></span>
              <div className="menu-label">
                <strong>Larger Reading Text</strong>
                <span>Increase font size across screens</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.largeText}
                className={`switch-pill ${settings.largeText ? 'is-on' : ''}`}
                onClick={() => updateSetting('largeText', !settings.largeText)}
              >
                <span />
              </button>
            </div>

            <div className="toggle-row">
              <span className="menu-icon terra"><Contrast size={18} /></span>
              <div className="menu-label">
                <strong>Enhanced Contrast</strong>
                <span>Sharper borders &amp; body contrast</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.highContrast}
                className={`switch-pill ${settings.highContrast ? 'is-on' : ''}`}
                onClick={() => updateSetting('highContrast', !settings.highContrast)}
              >
                <span />
              </button>
            </div>

            <div className="toggle-row">
              <span className="menu-icon navy"><Bell size={18} /></span>
              <div className="menu-label">
                <strong>Status Toasts</strong>
                <span>Confirm favorites &amp; planner updates</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.notifications}
                className={`switch-pill ${settings.notifications ? 'is-on' : ''}`}
                onClick={() => updateSetting('notifications', !settings.notifications)}
              >
                <span />
              </button>
            </div>
          </div>
        </section>

        <section className="menu-group">
          <span className="menu-group-label">Local Storage Data</span>
          <div className="panel-card">
            <div className="storage-row">
              <ShieldCheck size={18} className="storage-icon" />
              <div>
                <strong>Saved on this device</strong>
                <p>
                  {favorites.length} favorite sites, {savedStories.length} bookmarked stories, and{' '}
                  {plans.length} visit plans.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm btn-block"
              style={{ color: '#9B352D', borderColor: '#E0B4AF', marginTop: 12 }}
              onClick={() =>
                requestConfirm({
                  title: 'Reset Saved Data?',
                  message:
                    'This will clear all saved favorites, bookmarked stories, and visit plans from this browser.',
                  confirmLabel: 'Reset Data',
                  danger: true,
                  onConfirm: resetLocalData,
                })
              }
            >
              <Trash2 size={14} /> Reset Saved App Data
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export function AboutScreen() {
  const palette = [
    { name: 'Soft Cream', hex: '#F5F1EA' },
    { name: 'Midnight Navy', hex: '#24364B' },
    { name: 'Terracotta', hex: '#C4775A' },
    { name: 'Pure White', hex: '#FFFFFF' },
    { name: 'Charcoal', hex: '#242A30' },
    { name: 'Muted Blue Grey', hex: '#A7B4B8' },
  ];

  return (
    <div className="screen">
      <ScreenHeader
        title="About"
        subtitle="Heritage Explorer Mobile"
        variant="navy"
        backFallback="profile"
      />

      <div className="screen-scroll screen-padded">
        <div className="panel-card" style={{ marginBottom: 16 }}>
          <BrandLogo variant="dark" size="lg" />
          <p style={{ marginTop: 14, color: 'var(--color-charcoal-soft)', lineHeight: 1.65 }}>
            Heritage Explorer brings Pakistan’s iconic monuments, archaeological valleys, forts,
            and living museums together in one calm, easy-to-use mobile experience.
          </p>
          <p style={{ color: 'var(--color-charcoal-soft)', lineHeight: 1.65, marginBottom: 0 }}>
            Every photograph is stored locally from verified heritage archives matching each real
            destination, paired with accurate coordinates on an interactive English-labelled map.
          </p>
        </div>

        <div className="panel-card">
          <h2 className="panel-title">Design Identity</h2>
          <p className="panel-sub">Playfair Display headings &bull; DM Sans body typography</p>
          <div className="swatch-grid">
            {palette.map((c) => (
              <div key={c.hex} className="swatch-item">
                <span className="swatch-dot" style={{ background: c.hex }} />
                <div>
                  <strong>{c.name}</strong>
                  <span>{c.hex}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
