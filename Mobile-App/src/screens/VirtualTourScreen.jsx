import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, Landmark, MapPin } from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader.jsx';
import HeritageImage from '../components/HeritageImage.jsx';
import { VIRTUAL_MUSEUMS } from '../data/virtualTours.js';
import { siteImg } from '../data/sites.js';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function VirtualTourScreen() {
  const { current } = useNav();
  const { openLightbox } = useApp();

  const initialMuseum =
    VIRTUAL_MUSEUMS.find((m) => m.id === current.params?.museumId)?.id ||
    VIRTUAL_MUSEUMS[0].id;

  const [museumId, setMuseumId] = useState(initialMuseum);
  const [itemIdx, setItemIdx] = useState(0);

  useEffect(() => {
    if (current.params?.museumId) {
      const match = VIRTUAL_MUSEUMS.find((m) => m.id === current.params.museumId);
      if (match) {
        setMuseumId(match.id);
        setItemIdx(0);
      }
    }
  }, [current.params?.museumId]);

  const museum = VIRTUAL_MUSEUMS.find((m) => m.id === museumId) || VIRTUAL_MUSEUMS[0];
  const safeIdx = Math.min(itemIdx, museum.items.length - 1);
  const activeItem = museum.items[safeIdx];

  // Preload active museum gallery photos so arrow switches are instant
  useEffect(() => {
    museum.items.forEach((item) => {
      const preload = new window.Image();
      preload.src = siteImg(item.file);
    });
  }, [museum]);

  function selectMuseum(id) {
    setMuseumId(id);
    setItemIdx(0);
  }

  return (
    <div className="screen">
      <ScreenHeader
        title="Virtual Museum Tour"
        subtitle="Authentic gallery photographs"
        variant="navy"
        backFallback="home"
      />

      <div className="screen-scroll screen-padded">
        {/* Museum Collection Selector Tabs */}
        <div className="hscroll-row tour-museum-tabs" role="tablist" aria-label="Select museum gallery">
          {VIRTUAL_MUSEUMS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={museum.id === m.id}
              className={`filter-chip ${museum.id === m.id ? 'is-active' : ''}`}
              onClick={() => selectMuseum(m.id)}
            >
              {m.name}
            </button>
          ))}
        </div>

        {/* Museum Header Info */}
        <div className="tour-museum-meta">
          <div className="tour-museum-loc">
            <MapPin size={13} aria-hidden="true" />
            <span>{museum.location} &bull; {museum.period}</span>
          </div>
          <p>{museum.summary}</p>
        </div>

        {/* Main Gallery Viewer Card */}
        <article className="tour-viewer-card">
          <div className="tour-viewer-media">
            <HeritageImage
              file={activeItem.file}
              alt={activeItem.title}
              loading="eager"
              className="tour-viewer-img"
            />
            <button
              type="button"
              className="gallery-nav gallery-prev"
              aria-label="Previous gallery item"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setItemIdx((i) => (i - 1 + museum.items.length) % museum.items.length);
              }}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="gallery-nav gallery-next"
              aria-label="Next gallery item"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setItemIdx((i) => (i + 1) % museum.items.length);
              }}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="detail-zoom-btn"
              aria-label="Inspect full photograph"
              onClick={() =>
                openLightbox({
                  file: activeItem.file,
                  caption: `${activeItem.title} — ${activeItem.description}`,
                  source: activeItem.source,
                })
              }
            >
              <ZoomIn size={14} aria-hidden="true" />
              <span>Zoom</span>
            </button>
            <span className="tour-counter-pill">
              {safeIdx + 1} / {museum.items.length}
            </span>
          </div>

          <div className="tour-viewer-body">
            <div className="tour-section-tag">
              <Landmark size={12} aria-hidden="true" />
              <span>{activeItem.section}</span>
            </div>
            <h2 className="tour-item-title">{activeItem.title}</h2>
            <p className="tour-item-period">{activeItem.period}</p>
            <p className="tour-item-desc">{activeItem.description}</p>
            <div className="tour-sig-box">
              <strong>Historical Significance</strong>
              <p>{activeItem.significance}</p>
            </div>
          </div>
        </article>

        {/* Gallery Thumbnails Grid */}
        <section className="tour-thumb-section">
          <h3 className="section-title-sm" style={{ marginBottom: 10 }}>
            Gallery Stops ({museum.items.length})
          </h3>
          <div className="tour-thumb-grid">
            {museum.items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`tour-thumb-card ${idx === safeIdx ? 'is-active' : ''}`}
                aria-current={idx === safeIdx ? 'true' : undefined}
                onClick={() => setItemIdx(idx)}
              >
                <div className="tour-thumb-media">
                  <HeritageImage file={item.file} alt={item.title} />
                  <span className="tour-thumb-num">{idx + 1}</span>
                </div>
                <span className="tour-thumb-label">{item.title}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
