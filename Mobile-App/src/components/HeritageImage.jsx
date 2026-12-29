import React, { useState } from 'react';
import { Landmark } from 'lucide-react';
import { siteImg } from '../data/sites.js';

export default function HeritageImage({
  file,
  alt,
  className = '',
  style = {},
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);
  const src = siteImg(file);

  if (!src || failed) {
    return (
      <div
        className={`he-img-fallback ${className}`}
        style={style}
        role="img"
        aria-label={alt || 'Heritage site photograph'}
      >
        <Landmark size={26} strokeWidth={1.6} aria-hidden="true" />
        <span>{alt ? alt.slice(0, 32) : 'Heritage Site'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt || ''}
      loading={loading}
      className={className}
      style={style}
      onError={() => setFailed(true)}
      decoding="async"
    />
  );
}
