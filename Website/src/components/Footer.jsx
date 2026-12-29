import React from 'react';
import { Link } from 'react-router-dom';
import { Landmark } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" className="brand-logo">
              <span className="brand-mark" aria-hidden="true">
                <Landmark size={18} />
              </span>
              <span className="brand-name">Heritage Explorer</span>
            </Link>
            <p>
              A minimalist museum and heritage discovery platform dedicated to Pakistan’s ancient
              civilizations, architecture, museums, and living cultural traditions.
            </p>
          </div>

          <div className="footer-col">
            <h4>Discover</h4>
            <ul className="footer-links">
              <li><Link to="/explore">Explore Sites</Link></li>
              <li><Link to="/map">Interactive Map</Link></li>
              <li><Link to="/virtual-tour">Virtual Museum Tour</Link></li>
              <li><Link to="/stories">Historical Stories</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Plan &amp; Account</h4>
            <ul className="footer-links">
              <li><Link to="/planner">Visit Planner</Link></li>
              <li><Link to="/favorites">Favorites</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Academic Project</h4>
            <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.72)', marginBottom: '0.6rem' }}>
              University Human-Computer Interaction (HCI) Demonstration.
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--color-slate)', margin: 0 }}>
              Authentication, saved plans, and favorites are stored locally via
              localStorage for demonstration only—not production security.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Heritage Explorer. Educational HCI Project.</span>
          <span>Real photographs stored locally (Unsplash, Pexels, Harappa.com &amp; DOAM).</span>
        </div>
      </div>
    </footer>
  );
}
