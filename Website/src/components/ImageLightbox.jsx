import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Landmark } from 'lucide-react';
import { siteImg } from '../data/sites.js';

export default function ImageLightbox({ items, currentIndex, onClose, onChangeIndex }) {
  const isOpen = currentIndex !== null && items && items[currentIndex];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, currentIndex, items, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const item = items[currentIndex];

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title || item.caption}
      onClick={onClose}
    >
      <button
        type="button"
        className="icon-btn icon-btn-light lightbox-close"
        aria-label="Close full-size image"
        onClick={onClose}
      >
        <X size={20} aria-hidden="true" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            className="icon-btn icon-btn-light lightbox-nav lightbox-prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((currentIndex - 1 + items.length) % items.length);
            }}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn icon-btn-light lightbox-nav lightbox-next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((currentIndex + 1) % items.length);
            }}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </>
      )}

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img
          src={siteImg(item.file)}
          alt={item.title || item.caption}
          decoding="async"
        />
        <div className="lightbox-caption">
          {item.title && <h4>{item.title}</h4>}
          <p>{item.description || item.caption}</p>
          <div style={{ marginTop: '0.6rem', fontSize: '0.78rem', opacity: 0.85, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Landmark size={12} aria-hidden="true" />
            Image {currentIndex + 1} of {items.length} · Source: {item.source || 'Verified Heritage Photography'}
          </div>
        </div>
      </div>
    </div>
  );
}
