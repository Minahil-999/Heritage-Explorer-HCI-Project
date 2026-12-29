import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITES, HERO_IMAGE } from '../data/sites.js';
import { CATEGORIES } from '../data/content.js';
import HeritageImage from '../components/HeritageImage.jsx';
import SiteCard from '../components/SiteCard.jsx';

export default function HomePage() {
  const featured = [
    SITES[1], // Badshahi Mosque
    SITES[0], // Lahore Fort
    SITES[2], // Mohenjo-Daro
    SITES[3], // Taxila Museum
    SITES[5], // Rohtas Fort
    SITES[9], // Makli Necropolis
  ];

  const strip = [
    {
      num: '01',
      title: 'Heritage Sites',
      text: 'Curated historical forts, mosques, gardens, and ancient ruins across Pakistan.',
      to: '/explore',
    },
    {
      num: '02',
      title: 'Interactive Map',
      text: 'Locate all 10 destinations on an English-labelled interactive Leaflet map.',
      to: '/map',
    },
    {
      num: '03',
      title: 'Virtual Museum Tour',
      text: 'Browse authentic museum galleries, stone reliefs, and historical artifacts.',
      to: '/virtual-tour',
    },
    {
      num: '04',
      title: 'Historical Stories',
      text: 'Read concise editorial essays and timelines from the Indus Valley to modern eras.',
      to: '/stories',
    },
  ];

  const displayCats = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <div>
      {/* Minimalist Editorial Hero */}
      <section className="hero" aria-label="Hero">
        <div className="hero-bg">
          <HeritageImage file={HERO_IMAGE.file} alt={HERO_IMAGE.alt} width={1600} loading="eager" />
        </div>
        <div className="hero-scrim" aria-hidden="true" />

        <div className="container">
          <div className="hero-content">
            <span className="hero-eyebrow">Pakistan Museum &amp; Heritage Guide</span>
            <h1>Explore the Past. Discover Our Heritage.</h1>
            <p className="hero-lead">
              A calm, curated guide to Pakistan’s most enduring monuments, ancient cities, museums,
              and cultural traditions—designed for thoughtful exploration and learning.
            </p>
            <div className="hero-actions">
              <Link to="/explore" className="btn btn-primary btn-lg">
                Explore Heritage <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/map" className="btn btn-outline-light btn-lg">
                View Interactive Map
              </Link>
            </div>
          </div>
        </div>

        <span className="hero-caption">Badshahi Mosque, Lahore · Real Photograph</span>
      </section>

      {/* Clean Feature Strip */}
      <section className="feature-strip" aria-label="Platform highlights">
        <div className="container" style={{ padding: 0 }}>
          <div className="feature-strip-grid">
            {strip.map((item) => (
              <Link key={item.num} to={item.to} className="feature-strip-item">
                <span className="feature-strip-num">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Curated Selection</span>
              <h2>Featured Destinations</h2>
              <p className="section-subtitle">
                Begin with six landmark places spanning the Indus Valley Civilization, Gandhara
                art, Sur military architecture, and the Mughal era.
              </p>
            </div>
            <Link to="/explore" className="btn btn-outline">
              Explore All 10 Sites
            </Link>
          </div>

          <div className="grid-3">
            {featured.map((site) => (
              <SiteCard key={site.id} site={site} />
            ))}
          </div>
        </div>
      </section>

      {/* Explore by Category */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">Browse by Theme</span>
            <h2>Explore by Category</h2>
            <p className="section-subtitle">
              Filter destinations by historical typology—from quiet archaeological mounds to
              active places of worship and living museums.
            </p>
          </div>

          <div className="grid-3">
            {displayCats.map((cat) => {
              const count = SITES.filter((s) => s.category === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  to={`/explore?category=${encodeURIComponent(cat.id)}`}
                  className="cat-tile"
                >
                  <h3>{cat.name}</h3>
                  <span>
                    {count} {count === 1 ? 'Destination' : 'Destinations'} →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Short About Heritage Explorer */}
      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="about-split-media">
              <HeritageImage
                file="taxila-museum-1.jpg"
                alt="Limestone entrance of Taxila Museum dated 1928"
              />
            </div>

            <div>
              <span className="eyebrow">About Heritage Explorer</span>
              <h2>Designed Around Clarity, Authenticity &amp; Curiosity</h2>
              <p style={{ color: 'var(--color-charcoal-soft)' }}>
                Heritage Explorer is a website created to bring Pakistan’s museums, monuments, and
                archaeological sites together in one uncluttered, accessible reading and discovery
                experience.
              </p>
              <p style={{ color: 'var(--color-charcoal-soft)', marginBottom: '1.75rem' }}>
                Every photograph is a verified real location image stored locally for fast,
                reliable viewing, every map pin uses accurate coordinates on an English-labelled
                interactive map, and personal planning tools persist smoothly in your browser.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Link to="/stories" className="btn btn-navy">
                  Read Historical Stories <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/virtual-tour" className="btn btn-outline">
                  Virtual Museum Tour
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
