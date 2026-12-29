import React from 'react';
import { Landmark } from 'lucide-react';

export default function BrandLogo({ variant = 'light', size = 'md' }) {
  const dims = size === 'lg' ? 54 : size === 'sm' ? 30 : 38;
  const iconSize = size === 'lg' ? 28 : size === 'sm' ? 16 : 20;
  const textColor = variant === 'dark' ? '#24364B' : '#FFFFFF';
  const markBg =
    variant === 'dark' ? 'rgba(36, 54, 75, 0.08)' : 'rgba(196, 119, 90, 0.16)';

  return (
    <div className={`he-brand he-brand-${size}`} style={{ color: textColor }}>
      <span
        className="he-brand-mark"
        style={{
          width: dims,
          height: dims,
          background: markBg,
          borderColor: '#C4775A',
          color: '#C4775A',
        }}
        aria-hidden="true"
      >
        <Landmark size={iconSize} strokeWidth={1.8} />
      </span>
      <div className="he-brand-copy">
        <span className="he-brand-title" style={{ color: textColor }}>
          Heritage Explorer
        </span>
        {size === 'lg' && (
          <span
            className="he-brand-tagline"
            style={{
              color: variant === 'dark' ? '#6D7E84' : 'rgba(255,255,255,0.78)',
            }}
          >
            Pakistan Heritage &amp; Museum Guide
          </span>
        )}
      </div>
    </div>
  );
}
