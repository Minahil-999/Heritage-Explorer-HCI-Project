import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ZoomIn, Landmark } from 'lucide-react';
import { VIRTUAL_MUSEUMS } from '../data/virtualTours.js';
import HeritageImage from '../components/HeritageImage.jsx';
import ImageLightbox from '../components/ImageLightbox.jsx';

export default function VirtualTourPage() {
  const allArtifacts = useMemo(
    () =>
      VIRTUAL_MUSEUMS.flatMap((m) =>
        m.items.map((item) => ({
          ...item,
          museumName: m.name,
          galleryCategory: item.section,
        }))
      ),
    []
  );

  const categories = useMemo(
    () => ['All Galleries', ...Array.from(new Set(allArtifacts.map((a) => a.museumName)))],
    [allArtifacts]
  );

  const [selectedCat, setSelectedCat] = useState('All Galleries');
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems = useMemo(() => {
    if (selectedCat === 'All Galleries') return allArtifacts;
    return allArtifacts.filter((item) => item.museumName === selectedCat);
  }, [allArtifacts, selectedCat]);

  const current = visibleItems[activeIdx] || visibleItems[0];

  function handleCategory(cat) {
    setSelectedCat(cat);
    setActiveIdx(0);
    setLightboxIdx(null);
  }

  function prev() {
    setActiveIdx((i) => (i - 1 + visibleItems.length) % visibleItems.length);
  }

  function next() {
    setActiveIdx((i) => (i + 1) % visibleItems.length);
  }

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Virtual Museum Tour</span>
          </nav>
          <h1>Virtual Museum Tour</h1>
          <p>
            Step through curated photographs of real Pakistani museum galleries, Gandharan
            sculptures, Indus Valley artifacts, and Mughal interiors. This is an image-based
            exhibition—not a simulated 360-degree panorama.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {/* Gallery Category Filter */}
          <div className="chip-row" style={{ marginBottom: '1.75rem' }} role="group" aria-label="Filter gallery collections">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${selectedCat === cat ? 'active' : ''}`}
                aria-pressed={selectedCat === cat}
                onClick={() => handleCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Exhibition Stage */}
          {current && (
            <div className="tour-stage">
              <div
                className="tour-media"
                role="button"
                tabIndex={0}
                aria-label={`Enlarge photograph: ${current.title}`}
                onClick={() => setLightboxIdx(activeIdx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIdx(activeIdx);
                  }
                }}
              >
                <HeritageImage file={current.file} alt={current.title} width={1280} />

                <button
                  type="button"
                  className="icon-btn icon-btn-light tour-arrow tour-arrow-prev"
                  aria-label="Previous gallery image"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                >
                  <ChevronLeft size={19} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icon-btn icon-btn-light tour-arrow tour-arrow-next"
                  aria-label="Next gallery image"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                >
                  <ChevronRight size={19} aria-hidden="true" />
                </button>

                <span
                  style={{
                    position: 'absolute',
                    right: 14,
                    bottom: 14,
                    background: 'rgba(27,41,57,0.82)',
                    color: '#fff',
                    padding: '0.35rem 0.72rem',
                    fontSize: '0.76rem',
                    borderRadius: 2,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <ZoomIn size={13} aria-hidden="true" /> Enlarge
                </span>
              </div>

              <div className="tour-info">
                <div className="tour-info-body">
                  <span className="eyebrow">{current.museumName}</span>
                  <h2 style={{ fontSize: '1.6rem', marginBottom: '0.35rem' }}>{current.title}</h2>
                  <p style={{ fontSize: '0.84rem', color: 'var(--color-slate-deep)', fontWeight: 600 }}>
                    {current.section} · {current.period}
                  </p>
                  <p style={{ fontSize: '0.94rem', color: 'var(--color-charcoal-soft)' }}>
                    {current.description}
                  </p>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-charcoal-soft)', marginBottom: 0 }}>
                    <strong>Significance:</strong> {current.significance}
                  </p>
                </div>

                <div className="tour-info-footer">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      paddingTop: '1.25rem',
                      marginTop: '1.25rem',
                      borderTop: '1px solid var(--color-cream-dark)',
                    }}
                  >
                    <span style={{ fontSize: '0.82rem', color: 'var(--color-slate-deep)', fontWeight: 600 }}>
                      Item {activeIdx + 1} of {visibleItems.length}
                    </span>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button type="button" className="btn btn-sm btn-outline" onClick={prev}>
                        Previous
                      </button>
                      <button type="button" className="btn btn-sm btn-primary" onClick={next}>
                        Next
                      </button>
                    </div>
                  </div>
                  <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: 'var(--color-charcoal-soft)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Landmark size={12} aria-hidden="true" />
                    Source: {current.source || 'Verified Heritage Photography'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Artifact Gallery Grid */}
          <h2 style={{ marginBottom: '1.25rem' }}>Artifact &amp; Gallery Index</h2>
          <div className="grid-3">
            {visibleItems.map((item, idx) => (
              <article
                key={item.id}
                className="artifact-card"
                role="button"
                tabIndex={0}
                style={{
                  borderColor: idx === activeIdx ? 'var(--color-terracotta)' : 'var(--color-border)',
                }}
                onClick={() => {
                  setActiveIdx(idx);
                  setLightboxIdx(idx);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                    setLightboxIdx(idx);
                  }
                }}
              >
                <div className="artifact-media">
                  <HeritageImage file={item.file} alt={item.title} width={680} />
                </div>
                <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.09em', fontWeight: 700, color: 'var(--color-terracotta)', marginBottom: 4 }}>
                    {item.section}
                  </span>
                  <h3 style={{ fontSize: '1.14rem', marginBottom: '0.35rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--color-charcoal-soft)', margin: 0, flex: 1 }}>
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ImageLightbox
        items={visibleItems}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(nextIdx) => {
          setLightboxIdx(nextIdx);
          setActiveIdx(nextIdx);
        }}
      />
    </div>
  );
}
