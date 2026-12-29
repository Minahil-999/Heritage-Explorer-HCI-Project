import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import L from 'leaflet';
import {
  Heart,
  Calendar,
  ArrowLeft,
  ZoomIn,
  Landmark,
  ChevronLeft,
  ChevronRight,
  Navigation,
  Compass,
  Info,
  Wallet,
} from 'lucide-react';
import { getSiteById } from '../data/sites.js';
import { useApp } from '../context/AppContext.jsx';
import HeritageImage from '../components/HeritageImage.jsx';
import ImageLightbox from '../components/ImageLightbox.jsx';

export default function PlaceDetailsPage() {
  const { id } = useParams();
  const site = getSiteById(id);
  const { isFavorite, toggleFavorite } = useApp();

  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const miniMapRef = useRef(null);
  const miniMapInstance = useRef(null);

  useEffect(() => {
    setActiveIdx(0);
    setLightboxIdx(null);
  }, [id]);

  // Embedded Leaflet mini-map preview
  useEffect(() => {
    if (!site || !miniMapRef.current) return;
    if (miniMapInstance.current) {
      miniMapInstance.current.remove();
      miniMapInstance.current = null;
    }

    const map = L.map(miniMapRef.current, {
      center: site.coords,
      zoom: 12,
      zoomSnap: 1,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: 'center',
      doubleClickZoom: 'center',
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
    }).addTo(map);

    const pin = L.divIcon({
      className: 'he-mini-pin',
      html: `<svg width="26" height="34" viewBox="0 0 28 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M14 1C6.8 1 1 6.8 1 14c0 9.4 13 21 13 21s13-11.6 13-21C27 6.8 21.2 1 14 1z" fill="#C4775A" stroke="#24364B" stroke-width="2.4"/>
        <circle cx="14" cy="13.5" r="5" fill="#FFFFFF"/>
      </svg>`,
      iconSize: [26, 34],
      iconAnchor: [13, 34],
    });

    L.marker(site.coords, { icon: pin }).addTo(map);
    miniMapInstance.current = map;
    setTimeout(() => map.invalidateSize(), 150);

    return () => {
      map.remove();
      miniMapInstance.current = null;
    };
  }, [site]);

  if (!site) {
    return (
      <div className="container section">
        <div className="empty-state">
          <div className="empty-state-icon">
            <Landmark size={24} aria-hidden="true" />
          </div>
          <h2>Destination Not Found</h2>
          <p>We could not locate this heritage destination in our collection.</p>
          <Link to="/explore" className="btn btn-primary">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const saved = isFavorite(site.id);
  const gallery = site.gallery || [{ file: site.imageFile, caption: site.imageAlt }];
  const current = gallery[activeIdx] || gallery[0];

  function prevPhoto() {
    setActiveIdx((i) => (i - 1 + gallery.length) % gallery.length);
  }

  function nextPhoto() {
    setActiveIdx((i) => (i + 1) % gallery.length);
  }

  return (
    <div>
      {/* Editorial Hero */}
      <section className="details-banner">
        <div className="details-banner-img">
          <HeritageImage file={site.imageFile} alt={site.imageAlt} width={1600} loading="eager" />
        </div>
        <div className="details-banner-scrim" aria-hidden="true" />
        <div className="container details-banner-inner">
          <nav className="breadcrumb breadcrumb-light" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span>
            <Link to="/explore">Explore</Link> <span>/</span>
            <span>{site.name}</span>
          </nav>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <span className="tag tag-navy">{site.category}</span>
            {site.unesco && <span className="tag tag-terracotta">UNESCO World Heritage</span>}
          </div>

          <h1>{site.name}</h1>
          <p style={{ color: 'rgba(245,241,234,0.9)', margin: 0, fontSize: '1.05rem' }}>
            {site.localName} · {site.location} · {site.era}
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <Link to="/explore" className="btn btn-sm btn-ghost" style={{ marginBottom: '1.5rem' }}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to Explore
          </Link>

          <div className="details-layout">
            {/* Main Column */}
            <div>
              {/* Gallery */}
              <div
                className="details-main-photo"
                role="button"
                tabIndex={0}
                aria-label={`Open full-size view: ${current.caption}`}
                onClick={() => setLightboxIdx(activeIdx)}
                onKeyDown={(e) => {
                  if (e.target !== e.currentTarget) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIdx(activeIdx);
                  }
                }}
              >
                <HeritageImage file={current.file} alt={current.caption} width={1280} />
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="icon-btn icon-btn-light tour-arrow tour-arrow-prev"
                      aria-label="Previous destination image"
                      onClick={(e) => {
                        e.stopPropagation();
                        prevPhoto();
                      }}
                    >
                      <ChevronLeft size={19} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn-light tour-arrow tour-arrow-next"
                      aria-label="Next destination image"
                      onClick={(e) => {
                        e.stopPropagation();
                        nextPhoto();
                      }}
                    >
                      <ChevronRight size={19} aria-hidden="true" />
                    </button>
                  </>
                )}
                <span
                  style={{
                    position: 'absolute',
                    right: 12,
                    bottom: 12,
                    background: 'rgba(27,41,57,0.82)',
                    color: '#fff',
                    padding: '0.35rem 0.7rem',
                    fontSize: '0.78rem',
                    borderRadius: 2,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <ZoomIn size={13} aria-hidden="true" /> Enlarge
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  fontSize: '0.84rem',
                  color: 'var(--color-charcoal-soft)',
                  marginBottom: '0.85rem',
                  flexWrap: 'wrap',
                }}
              >
                <span>{current.caption}</span>
                <span style={{ color: 'var(--color-slate-deep)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Landmark size={12} aria-hidden="true" />
                  {current.source || site.sourceLabel || 'Verified Heritage Photography'}
                </span>
              </div>

              {gallery.length > 1 && (
                <div className="details-thumbs">
                  {gallery.map((g, idx) => (
                    <button
                      key={g.file}
                      type="button"
                      className={`thumb-btn ${idx === activeIdx ? 'active' : ''}`}
                      aria-label={`Photo ${idx + 1}: ${g.caption}`}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <HeritageImage file={g.file} alt={g.caption} width={360} />
                    </button>
                  ))}
                </div>
              )}

              <div className="details-block">
                <h2>Historical Background</h2>
                {site.history.map((para, idx) => (
                  <p key={idx} style={{ color: 'var(--color-charcoal-soft)' }}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="details-block">
                <h2>Cultural Importance &amp; Architecture</h2>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.35rem' }}>Cultural Importance</h3>
                <p style={{ color: 'var(--color-charcoal-soft)' }}>{site.significance}</p>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.35rem' }}>Architectural Information</h3>
                <p style={{ color: 'var(--color-charcoal-soft)', marginBottom: 0 }}>{site.architecture}</p>
              </div>

              <div className="details-block">
                <h2>Interesting Facts</h2>
                <ul className="styled-list" style={{ color: 'var(--color-charcoal-soft)' }}>
                  {site.facts.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="details-sidebar">
              <div className="panel panel-padded">
                <h2 style={{ fontSize: '1.38rem', marginBottom: '0.6rem' }}>Location &amp; Visit Info</h2>

                <div
                  ref={miniMapRef}
                  className="mini-map-box"
                  aria-label={`Map preview showing ${site.name}`}
                />

                <div style={{ marginBottom: '1.25rem' }}>
                  <div className="info-kv">
                    <small>Address</small>
                    <span>{site.address}</span>
                  </div>
                  <div className="info-kv">
                    <small>Coordinates</small>
                    <span>
                      {site.coords[0].toFixed(4)}° N, {site.coords[1].toFixed(4)}° E
                    </span>
                  </div>
                  <div className="info-kv">
                    <small>Best Time to Visit</small>
                    <span>{site.bestTime}</span>
                  </div>
                  <div className="info-kv">
                    <small>Visiting Hours (Verify Locally)</small>
                    <span>{site.visitingHours}</span>
                  </div>
                  <div className="info-kv">
                    <small>Entry Fee (Verify Locally)</small>
                    <span>{site.entryFee}</span>
                  </div>
                  {site.howToReach && (
                    <div className="info-kv">
                      <small>
                        <Navigation size={12} aria-hidden="true" />
                        How to Reach
                      </small>
                      <span>{site.howToReach}</span>
                    </div>
                  )}
                  {site.mustSeeAttractions?.length > 0 && (
                    <div className="info-kv">
                      <small>
                        <Compass size={12} aria-hidden="true" />
                        Must-See Attractions
                      </small>
                      <ul className="info-kv-list">
                        {site.mustSeeAttractions.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {site.beforeYouVisit && (
                    <div className="info-kv">
                      <small>
                        <Info size={12} aria-hidden="true" />
                        Before You Visit
                      </small>
                      <span>{site.beforeYouVisit}</span>
                    </div>
                  )}
                  {site.estimatedBudget && (
                    <div className="info-kv">
                      <small>
                        <Wallet size={12} aria-hidden="true" />
                        Estimated Visit Budget (PKR)
                      </small>
                      <span>{site.estimatedBudget}</span>
                      <p className="info-kv-disclaimer">
                        Note: All prices and expenses are approximate estimates and may vary
                        depending on the season, transportation, personal preferences and current
                        local rates.
                      </p>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <button
                    type="button"
                    className={`btn btn-block ${saved ? 'btn-navy' : 'btn-primary'}`}
                    onClick={() => toggleFavorite(site.id, site.name)}
                  >
                    <Heart size={16} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
                    {saved ? 'Saved to Favorites' : 'Save to Favorites'}
                  </button>
                  <Link
                    to={`/planner?site=${encodeURIComponent(site.id)}`}
                    className="btn btn-outline btn-block"
                  >
                    <Calendar size={16} aria-hidden="true" /> Add to Visit Planner
                  </Link>
                  <Link
                    to={`/map?site=${encodeURIComponent(site.id)}`}
                    className="btn btn-ghost btn-block"
                  >
                    Open in Full Interactive Map →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ImageLightbox
        items={gallery}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
