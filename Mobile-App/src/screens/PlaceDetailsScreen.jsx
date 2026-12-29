import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  Heart,
  MapPin,
  Award,
  Calendar,
  Map as MapIcon,
  Landmark,
  Clock,
  Ticket,
  Sun,
  Navigation,
  Wallet,
  CheckCircle2,
  ZoomIn,
  ChevronRight,
  Info,
} from 'lucide-react';
import HeritageImage from '../components/HeritageImage.jsx';
import ScreenHeader from '../components/ScreenHeader.jsx';
import { getSiteById, siteImg } from '../data/sites.js';
import { VIRTUAL_MUSEUMS } from '../data/virtualTours.js';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function PlaceDetailsScreen() {
  const { current, navigate, switchTab, goBack } = useNav();
  const { isFavorite, toggleFavorite, openLightbox } = useApp();

  const site = getSiteById(current.params?.siteId);
  const [imgIdx, setImgIdx] = useState(0);
  const [tab, setTab] = useState('overview');

  // Preload all gallery photographs so arrow switches are instant
  useEffect(() => {
    if (!site) return;
    setImgIdx(0);
    const items = site.gallery?.length
      ? site.gallery
      : [{ file: site.imageFile }];
    items.forEach((item) => {
      const preload = new window.Image();
      preload.src = siteImg(item.file);
    });
  }, [site]);

  if (!site) {
    return (
      <div className="screen">
        <ScreenHeader
          title="Destination Details"
          variant="navy"
          backFallback="explore"
        />
        <div className="screen-scroll screen-padded">
          <div className="empty-card">
            <h3>Destination not found</h3>
            <p>This heritage site could not be loaded.</p>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => goBack('explore')}>
              Back to Explore
            </button>
          </div>
        </div>
      </div>
    );
  }

  const gallery = site.gallery?.length
    ? site.gallery
    : [{ file: site.imageFile, caption: site.imageAlt, source: site.sourceLabel }];
  const safeIdx = Math.min(imgIdx, gallery.length - 1);
  const activeImg = gallery[safeIdx];
  const fav = isFavorite(site.id);

  // Match related virtual tour if available
  const matchingTour =
    VIRTUAL_MUSEUMS.find((m) =>
      m.items.some((item) => item.file === site.imageFile)
    ) || VIRTUAL_MUSEUMS[0];

  return (
    <div className="screen detail-screen">
      {/* Consistent Top Navigation Header */}
      <ScreenHeader
        title="Destination Details"
        subtitle={site.location}
        variant="navy"
        onBack={() => goBack('explore')}
        right={
          <button
            type="button"
            className={`header-icon-btn ${fav ? 'is-fav-header' : ''}`}
            aria-label={fav ? `Remove ${site.name} from favorites` : `Save ${site.name} to favorites`}
            title={fav ? 'Remove from favorites' : 'Save to favorites'}
            onClick={() => toggleFavorite(site.id, site.name)}
          >
            <Heart size={19} fill={fav ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        }
      />

      <div className="screen-scroll detail-scroll">
        {/* Large Hero Photo Carousel */}
        <div className="detail-hero">
          <HeritageImage
            file={activeImg.file}
            alt={activeImg.caption || site.name}
            loading="eager"
            className="detail-hero-img"
          />
          <div className="detail-hero-scrim" aria-hidden="true" />

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                className="gallery-nav gallery-prev"
                aria-label="Previous photo"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setImgIdx((i) => (i - 1 + gallery.length) % gallery.length);
                }}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="gallery-nav gallery-next"
                aria-label="Next photo"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setImgIdx((i) => (i + 1) % gallery.length);
                }}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </>
          )}

          <button
            type="button"
            className="detail-zoom-btn"
            aria-label="View photo full screen"
            onClick={() => openLightbox(activeImg)}
          >
            <ZoomIn size={14} aria-hidden="true" />
            <span>{safeIdx + 1}/{gallery.length}</span>
          </button>

          {gallery.length > 1 && (
            <div className="detail-dots" aria-hidden="true">
              {gallery.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`detail-dot ${i === safeIdx ? 'is-active' : ''}`}
                  onClick={() => setImgIdx(i)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content Sheet */}
        <div className="detail-body">
          <div className="detail-badges">
            <span className="cat-pill">{site.category}</span>
            {site.unesco && (
              <span className="unesco-pill">
                <Award size={12} aria-hidden="true" /> UNESCO World Heritage
              </span>
            )}
          </div>

          <h1 className="detail-title">{site.name}</h1>
          {site.localName && (
            <p className="detail-local-name">Also known as {site.localName}</p>
          )}

          <div className="detail-meta-row">
            <span className="detail-meta-item">
              <MapPin size={14} aria-hidden="true" /> {site.location}
            </span>
          </div>
          <p className="detail-era">{site.era}</p>

          {/* Thumbnail Strip */}
          {gallery.length > 1 && (
            <div className="detail-thumb-row">
              {gallery.map((g, i) => (
                <button
                  key={g.file}
                  type="button"
                  className={`detail-thumb ${i === safeIdx ? 'is-active' : ''}`}
                  aria-label={`View photo ${i + 1}: ${g.caption}`}
                  onClick={() => setImgIdx(i)}
                >
                  <HeritageImage file={g.file} alt={g.caption} />
                </button>
              ))}
            </div>
          )}

          {/* Primary Action Buttons */}
          <div className="detail-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm detail-action-btn"
              onClick={() => navigate('planner', { siteId: site.id })}
            >
              <Calendar size={15} aria-hidden="true" /> Plan Visit
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm detail-action-btn"
              onClick={() => switchTab('map', { siteId: site.id })}
            >
              <MapIcon size={15} aria-hidden="true" /> On Map
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm detail-action-btn"
              onClick={() => navigate('tour', { museumId: matchingTour.id })}
            >
              <Landmark size={15} aria-hidden="true" /> Tour
            </button>
          </div>

          {/* Segmented Tabs */}
          <div className="segmented-tabs" role="tablist" aria-label="Site details sections">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'history', label: 'History' },
              { id: 'visit', label: 'Visit Guide' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={`seg-tab ${tab === item.id ? 'is-active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Tab Panels */}
          {tab === 'overview' && (
            <div className="detail-panel">
              <p className="detail-paragraph">{site.shortDescription}</p>

              <div className="info-block">
                <h3>Historical Significance</h3>
                <p>{site.significance}</p>
              </div>

              {site.mustSeeAttractions?.length > 0 && (
                <div className="info-block">
                  <h3>Must-See Highlights</h3>
                  <ul className="check-list">
                    {site.mustSeeAttractions.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {site.facts?.length > 0 && (
                <div className="info-block">
                  <h3>Key Facts</h3>
                  <div className="facts-stack">
                    {site.facts.map((f, i) => (
                      <div key={i} className="fact-note-card">
                        <span className="fact-idx">{String(i + 1).padStart(2, '0')}</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'history' && (
            <div className="detail-panel">
              <div className="info-block">
                <h3>Historical Story</h3>
                {site.history.map((para, i) => (
                  <p key={i} className="detail-paragraph">
                    {para}
                  </p>
                ))}
              </div>
              <div className="info-block">
                <h3>Architecture &amp; Craft</h3>
                <p className="detail-paragraph">{site.architecture}</p>
              </div>
            </div>
          )}

          {tab === 'visit' && (
            <div className="detail-panel">
              <div className="guide-row">
                <Clock size={17} aria-hidden="true" />
                <div>
                  <strong>Visiting Hours</strong>
                  <p>{site.visitingHours}</p>
                </div>
              </div>
              <div className="guide-row">
                <Ticket size={17} aria-hidden="true" />
                <div>
                  <strong>Entry Fee</strong>
                  <p>{site.entryFee}</p>
                </div>
              </div>
              <div className="guide-row">
                <Sun size={17} aria-hidden="true" />
                <div>
                  <strong>Best Time to Visit</strong>
                  <p>{site.bestTime}</p>
                </div>
              </div>
              <div className="guide-row">
                <Navigation size={17} aria-hidden="true" />
                <div>
                  <strong>How to Reach</strong>
                  <p>{site.howToReach}</p>
                </div>
              </div>
              <div className="guide-row">
                <Wallet size={17} aria-hidden="true" />
                <div>
                  <strong>Estimated Budget</strong>
                  <p>{site.estimatedBudget}</p>
                </div>
              </div>
              <div className="guide-row">
                <Info size={17} aria-hidden="true" />
                <div>
                  <strong>Before You Visit</strong>
                  <p>{site.beforeYouVisit}</p>
                </div>
              </div>

              {site.guidelines?.length > 0 && (
                <div className="info-block" style={{ marginTop: 14 }}>
                  <h3>Visitor Guidelines</h3>
                  <ul className="check-list">
                    {site.guidelines.map((g) => (
                      <li key={g}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
