import React, { useState, useEffect } from 'react';
import { Landmark } from 'lucide-react';
import { siteImg } from '../data/sites.js';

/**
 * Displays a verified, locally stored real photograph.
 * If an asset is unavailable or fails to decode, shows a calm,
 * editorial heritage fallback card (never AI-generated or fake imagery).
 */
export default function HeritageImage({
  file,
  alt,
  className = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [file]);

  if (failed || !file) {
    return (
      <div className={`heritage-img-fallback ${className}`} role="img" aria-label={alt || 'Heritage site photograph unavailable'}>
        <span className="heritage-fallback-emblem" aria-hidden="true">
          <Landmark size={26} />
        </span>
        <strong>Heritage Photograph Unavailable</strong>
        <span>{alt || 'This local heritage photograph could not be displayed right now.'}</span>
      </div>
    );
  }

  return (
    <img
      src={siteImg(file)}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
