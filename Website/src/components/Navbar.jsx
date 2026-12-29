import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Landmark, Menu, X, Search, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function Navbar() {
  const { currentUser, favorites, logoutUser } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const location = useLocation();

  const userInitial = currentUser?.name?.trim()?.charAt(0)?.toUpperCase() || '';

  useEffect(() => {
    setDrawerOpen(false);
    setProfileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen && !profileMenuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setProfileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, profileMenuOpen]);

  useEffect(() => {
    if (!profileMenuOpen) return;
    const onClickOutside = (e) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [profileMenuOpen]);

  function handleSignOut() {
    setProfileMenuOpen(false);
    setDrawerOpen(false);
    logoutUser();
  }

  return (
    <>
      <header className="site-header">
        <div className="nav-container">
          <Link to="/" className="brand-logo" aria-label="Heritage Explorer Home">
            <span className="brand-mark" aria-hidden="true">
              <Landmark size={18} />
            </span>
            <span className="brand-name">Heritage Explorer</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            <NavLink to="/" end className="nav-link">Home</NavLink>
            <NavLink to="/explore" className="nav-link">Explore</NavLink>
            <NavLink to="/map" className="nav-link">Map</NavLink>
            <NavLink to="/virtual-tour" className="nav-link">Virtual Tour</NavLink>
            <NavLink to="/stories" className="nav-link">Stories</NavLink>
            <NavLink to="/planner" className="nav-link">Visit Planner</NavLink>
            <NavLink to="/favorites" className="nav-link">
              Favorites
              {favorites.length > 0 && (
                <span className="nav-count">{favorites.length}</span>
              )}
            </NavLink>
            <NavLink to="/reviews" className="nav-link">Reviews &amp; Ratings</NavLink>
          </nav>

          <div className="nav-actions">
            <Link
              to="/explore"
              className="nav-search-btn"
              aria-label="Explore heritage destinations"
              title="Explore"
            >
              <Search size={18} aria-hidden="true" />
            </Link>

            <div className="nav-auth">
              {currentUser ? (
                <div className="nav-profile-wrap" ref={profileMenuRef}>
                  <button
                    type="button"
                    className={`nav-avatar-btn ${profileMenuOpen ? 'is-open' : ''}`}
                    aria-label={`Account menu for ${currentUser.name}`}
                    aria-haspopup="menu"
                    aria-expanded={profileMenuOpen}
                    onClick={() => setProfileMenuOpen((open) => !open)}
                  >
                    {userInitial}
                  </button>

                  {profileMenuOpen && (
                    <div className="nav-profile-dropdown" role="menu">
                      <div className="nav-profile-header">
                        <span className="nav-profile-avatar-sm" aria-hidden="true">
                          {userInitial}
                        </span>
                        <span className="nav-profile-name">{currentUser.name}</span>
                      </div>
                      <button
                        type="button"
                        role="menuitem"
                        className="nav-profile-signout"
                        onClick={handleSignOut}
                      >
                        <LogOut size={15} aria-hidden="true" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="btn btn-sm btn-primary">
                  Login / Sign Up
                </Link>
              )}
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <>
          <div className="drawer-backdrop" aria-hidden="true" onClick={() => setDrawerOpen(false)} />
          <aside className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <div className="drawer-header">
              <Link to="/" className="brand-logo">
                <span className="brand-mark" aria-hidden="true">
                  <Landmark size={17} />
                </span>
                <span className="brand-name">Heritage Explorer</span>
              </Link>
              <button
                type="button"
                className="icon-btn icon-btn-light"
                aria-label="Close navigation menu"
                onClick={() => setDrawerOpen(false)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav className="drawer-links" aria-label="Mobile Navigation">
              <NavLink to="/" end className="drawer-link">Home</NavLink>
              <NavLink to="/explore" className="drawer-link">Explore Heritage</NavLink>
              <NavLink to="/map" className="drawer-link">Interactive Map</NavLink>
              <NavLink to="/virtual-tour" className="drawer-link">Virtual Museum Tour</NavLink>
              <NavLink to="/stories" className="drawer-link">Historical Stories</NavLink>
              <NavLink to="/planner" className="drawer-link">Visit Planner</NavLink>
              <NavLink to="/favorites" className="drawer-link">
                <span>Favorites</span>
                {favorites.length > 0 && (
                  <span className="nav-count">{favorites.length}</span>
                )}
              </NavLink>
              <NavLink to="/reviews" className="drawer-link">Reviews &amp; Ratings</NavLink>
            </nav>

            <div className="drawer-footer">
              {currentUser ? (
                <>
                  <div className="drawer-user-card">
                    <span className="nav-profile-avatar-sm" aria-hidden="true">
                      {userInitial}
                    </span>
                    <span className="drawer-user-name">{currentUser.name}</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline-light btn-block"
                    onClick={handleSignOut}
                  >
                    <LogOut size={16} aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn btn-primary btn-block">Login / Sign Up</Link>
              )}
            </div>
          </aside>
        </>
      )}
    </>
  );
}
