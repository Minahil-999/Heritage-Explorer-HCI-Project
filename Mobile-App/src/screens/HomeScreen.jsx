import React from 'react';
import {
  Search,
  MapPin,
  Heart,
  Compass,
  Map as MapIcon,
  Landmark,
  BookOpen,
  Calendar,
  ArrowRight,
  Award,
  ChevronRight,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo.jsx';
import HeritageImage from '../components/HeritageImage.jsx';
import { SITES } from '../data/sites.js';
import { CATEGORIES, HISTORICAL_FACTS } from '../data/content.js';
import { STORIES } from '../data/stories.js';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function HomeScreen() {
  const { currentUser, isGuest, isFavorite, toggleFavorite, plans } = useApp();
  const { navigate, switchTab } = useNav();

  const firstName = isGuest
    ? 'Guest User'
    : (currentUser?.name || 'Explorer').split(' ')[0];

  const featuredSites = [
    SITES[1], // Badshahi Mosque
    SITES[0], // Lahore Fort
    SITES[2], // Mohenjo-Daro
    SITES[3], // Taxila Museum
    SITES[5], // Rohtas Fort
    SITES[9], // Makli Necropolis
  ];

  const spotlight = SITES[0]; // Lahore Fort
  const featuredStory = STORIES[0];
  const displayCats = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <div className="screen home-screen">
      {/* Top App Bar */}
      <header className="home-topbar">
        <BrandLogo variant="light" size="sm" />
        <button
          type="button"
          className="topbar-icon-btn"
          aria-label="Search heritage sites"
          onClick={() => switchTab('explore')}
        >
          <Search size={19} strokeWidth={2.1} aria-hidden="true" />
        </button>
      </header>

      <div className="screen-scroll home-scroll">
        {/* Greeting Banner */}
        <section className="home-greeting-band">
          <div className="home-greeting-row">
            <div>
              <p className="home-greeting-sub">
                {isGuest ? 'Exploring as' : 'Welcome back,'}
              </p>
              <h1 className="home-greeting-name">{firstName}</h1>
            </div>
            {isGuest && (
              <button
                type="button"
                className="guest-pill"
                onClick={() => switchTab('profile')}
              >
                Guest Account
              </button>
            )}
          </div>

          <button
            type="button"
            className="home-search-pill"
            onClick={() => switchTab('explore')}
          >
            <Search size={16} aria-hidden="true" />
            <span>Search forts, mosques, museums, cities...</span>
          </button>
        </section>

        <div className="home-body">
          {/* Spotlight Card */}
          <article
            className="spotlight-card"
            onClick={() => navigate('place', { siteId: spotlight.id })}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('place', { siteId: spotlight.id })}
          >
            <HeritageImage
              file={spotlight.imageFile}
              alt={spotlight.imageAlt}
              loading="eager"
              className="spotlight-img"
            />
            <div className="spotlight-scrim" aria-hidden="true" />
            <div className="spotlight-top">
              <span className="unesco-pill">
                <Award size={12} aria-hidden="true" /> UNESCO Site
              </span>
              <button
                type="button"
                className={`fav-circle-btn ${isFavorite(spotlight.id) ? 'is-fav' : ''}`}
                aria-label={isFavorite(spotlight.id) ? 'Remove from favorites' : 'Save to favorites'}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(spotlight.id, spotlight.name);
                }}
              >
                <Heart
                  size={16}
                  fill={isFavorite(spotlight.id) ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>
            <div className="spotlight-content">
              <span className="spotlight-eyebrow">Featured Destination</span>
              <h2 className="spotlight-title">{spotlight.name}</h2>
              <div className="spotlight-loc">
                <MapPin size={13} aria-hidden="true" />
                <span>{spotlight.location}</span>
              </div>
              <span className="spotlight-cta">
                Discover Details <ArrowRight size={14} aria-hidden="true" />
              </span>
            </div>
          </article>

          {/* Quick Actions Grid */}
          <section className="home-section">
            <div className="quick-grid">
              <button type="button" className="quick-tile" onClick={() => switchTab('explore')}>
                <span className="quick-icon quick-icon-terra">
                  <Compass size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="quick-title">Explore Sites</span>
                <span className="quick-meta">10 landmarks</span>
              </button>

              <button type="button" className="quick-tile" onClick={() => switchTab('map')}>
                <span className="quick-icon quick-icon-navy">
                  <MapIcon size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="quick-title">Interactive Map</span>
                <span className="quick-meta">Live pins</span>
              </button>

              <button type="button" className="quick-tile" onClick={() => navigate('tour')}>
                <span className="quick-icon quick-icon-navy">
                  <Landmark size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="quick-title">Virtual Tour</span>
                <span className="quick-meta">3 museums</span>
              </button>

              <button type="button" className="quick-tile" onClick={() => navigate('stories')}>
                <span className="quick-icon quick-icon-terra">
                  <BookOpen size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="quick-title">Stories</span>
                <span className="quick-meta">{STORIES.length} essays</span>
              </button>
            </div>
          </section>

          {/* Visit Planner Shortcut */}
          <button
            type="button"
            className="planner-banner"
            onClick={() => navigate('planner')}
          >
            <span className="planner-banner-icon">
              <Calendar size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="planner-banner-copy">
              <strong>Visit Planner</strong>
              <span>
                {plans.length > 0
                  ? `${plans.length} planned ${plans.length === 1 ? 'visit' : 'visits'} in your itinerary`
                  : 'Schedule heritage stops & personal notes'}
              </span>
            </span>
            <ChevronRight size={19} className="planner-banner-arrow" aria-hidden="true" />
          </button>

          {/* Browse by Category */}
          <section className="home-section">
            <div className="section-row-head">
              <h2 className="section-title-sm">Browse by Theme</h2>
              <button
                type="button"
                className="section-link-btn"
                onClick={() => switchTab('explore')}
              >
                See all
              </button>
            </div>
            <div className="hscroll-row">
              {displayCats.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="theme-chip"
                  onClick={() => switchTab('explore', { category: cat.id })}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </section>

          {/* Popular Heritage Sites */}
          <section className="home-section">
            <div className="section-row-head">
              <h2 className="section-title-sm">Featured Sites</h2>
              <button
                type="button"
                className="section-link-btn"
                onClick={() => switchTab('explore')}
              >
                All 10 sites
              </button>
            </div>
            <div className="hscroll-cards">
              {featuredSites.map((site) => {
                const fav = isFavorite(site.id);
                return (
                  <article
                    key={site.id}
                    className="mini-site-card"
                    onClick={() => navigate('place', { siteId: site.id })}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && navigate('place', { siteId: site.id })}
                  >
                    <div className="mini-site-media">
                      <HeritageImage file={site.imageFile} alt={site.imageAlt} />
                      <button
                        type="button"
                        className={`fav-circle-btn fav-sm ${fav ? 'is-fav' : ''}`}
                        aria-label={fav ? `Remove ${site.name} from favorites` : `Save ${site.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(site.id, site.name);
                        }}
                      >
                        <Heart size={14} fill={fav ? 'currentColor' : 'none'} aria-hidden="true" />
                      </button>
                      {site.unesco && <span className="mini-unesco-tag">UNESCO</span>}
                    </div>
                    <div className="mini-site-body">
                      <span className="mini-site-cat">{site.category}</span>
                      <h3 className="mini-site-title">{site.name}</h3>
                      <span className="mini-site-loc">
                        <MapPin size={11} aria-hidden="true" /> {site.location}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Featured Historical Story */}
          <section className="home-section">
            <div className="section-row-head">
              <h2 className="section-title-sm">Historical Story</h2>
              <button
                type="button"
                className="section-link-btn"
                onClick={() => navigate('stories')}
              >
                Read more
              </button>
            </div>
            <article
              className="story-feature-card"
              onClick={() => navigate('stories', { storyId: featuredStory.id })}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === 'Enter' && navigate('stories', { storyId: featuredStory.id })
              }
            >
              <div className="story-feature-thumb">
                <HeritageImage file={featuredStory.imageFile} alt={featuredStory.imageAlt} />
              </div>
              <div className="story-feature-copy">
                <span className="story-feature-meta">
                  {featuredStory.category} &bull; {featuredStory.readTime}
                </span>
                <h3>{featuredStory.title}</h3>
                <p>{featuredStory.subtitle}</p>
              </div>
            </article>
          </section>

          {/* Heritage Facts */}
          <section className="home-section" style={{ paddingBottom: 18 }}>
            <h2 className="section-title-sm" style={{ marginBottom: 12 }}>Heritage at a Glance</h2>
            <div className="facts-grid">
              {HISTORICAL_FACTS.map((fact) => (
                <div key={fact.title} className="fact-tile">
                  <strong className="fact-num">{fact.number}</strong>
                  <span className="fact-title">{fact.title}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
