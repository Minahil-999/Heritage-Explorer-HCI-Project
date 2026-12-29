import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNav } from '../context/NavigationContext.jsx';

export default function ScreenHeader({
  title,
  subtitle,
  onBack,
  backFallback,
  right = null,
  variant = 'navy',
  showBack = true,
}) {
  const { goBack } = useNav();

  const handleBack = () => {
    if (onBack) onBack();
    else goBack(backFallback);
  };

  return (
    <header className={`screen-header screen-header-${variant}`}>
      <div className="screen-header-left">
        {showBack && (
          <button
            type="button"
            className="header-back-btn"
            aria-label="Go back"
            onClick={handleBack}
          >
            <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
          </button>
        )}
        <div className="screen-header-text">
          <h1 className="screen-header-title">{title}</h1>
          {subtitle && <p className="screen-header-subtitle">{subtitle}</p>}
        </div>
      </div>
      {right && <div className="screen-header-right">{right}</div>}
    </header>
  );
}
