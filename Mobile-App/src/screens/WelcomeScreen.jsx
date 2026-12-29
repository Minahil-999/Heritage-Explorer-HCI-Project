import React from 'react';
import { ArrowRight, Compass, UserRound } from 'lucide-react';
import BrandLogo from '../components/BrandLogo.jsx';
import HeritageImage from '../components/HeritageImage.jsx';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function WelcomeScreen() {
  const { loginAsGuest } = useApp();
  const { navigate } = useNav();

  return (
    <div className="welcome-screen">
      {/* Top Heritage Photograph Banner */}
      <div className="welcome-hero">
        <HeritageImage
          file="badshahi-hero.jpg"
          alt="Badshahi Mosque in Lahore, Pakistan"
          loading="eager"
          className="welcome-hero-img"
        />
        <div className="welcome-hero-scrim" aria-hidden="true" />
        <div className="welcome-hero-content">
          <BrandLogo variant="light" size="lg" />
          <div className="welcome-hero-pill">
            <Compass size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>10 Iconic Landmarks &bull; 6 UNESCO Sites</span>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Welcome Card */}
      <div className="welcome-sheet">
        <span className="eyebrow">Welcome</span>
        <h1 className="welcome-heading">Explore the Past. Discover Our Heritage.</h1>
        <p className="welcome-copy">
          Your mobile guide to Pakistan’s historic forts, mosques, ancient cities, museums,
          and curated stories.
        </p>

        <div className="welcome-actions">
          <button
            type="button"
            className="btn btn-primary btn-block btn-lg"
            onClick={() => navigate('login')}
          >
            Log In <ArrowRight size={17} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="btn btn-navy-outline btn-block btn-lg"
            onClick={() => navigate('signup')}
          >
            Sign Up
          </button>

          <div className="welcome-divider" aria-hidden="true">
            <span>or explore without an account</span>
          </div>

          <button
            type="button"
            className="btn-guest-link"
            onClick={loginAsGuest}
          >
            <UserRound size={16} strokeWidth={2.1} aria-hidden="true" />
            <span>Continue as Guest</span>
          </button>
        </div>

        <p className="welcome-footnote">
          Guest sessions let you explore every site, map, museum tour, story, and visit plan right away.
        </p>
      </div>
    </div>
  );
}
