import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronDown, Check } from 'lucide-react';

/**
 * Custom accessible dropdown menu rendered inside the phone viewport.
 * Avoids native OS <select> popups escaping outside the smartphone frame.
 * Automatically adjusts placement (opens downward by default, flips upward
 * when there is insufficient room inside the nearest scroll/phone container).
 */
export default function CustomSelect({
  id,
  value,
  options,
  onChange,
  placeholder = 'Select an option',
  variant = 'light', // 'light' | 'compact'
  disabled = false,
  ariaLabel,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const [maxMenuHeight, setMaxMenuHeight] = useState(220);
  const wrapRef = useRef(null);
  const listRef = useRef(null);

  const selected = options.find((opt) => opt.value === value) || null;

  const computePlacement = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;

    const triggerRect = el.getBoundingClientRect();
    // Bound dropdown strictly inside the phone viewport / shell
    const phoneEl = el.closest('.phone-viewport') || el.closest('.phone-fullscreen') || document.documentElement;
    const boundRect = phoneEl.getBoundingClientRect();

    const spaceBelow = boundRect.bottom - triggerRect.bottom - 10;
    const spaceAbove = triggerRect.top - boundRect.top - 10;

    // Estimate desired height (~40px per option + padding)
    const desired = Math.min(240, options.length * 42 + 12);

    if (spaceBelow < Math.min(150, desired) && spaceAbove > spaceBelow) {
      setDropUp(true);
      setMaxMenuHeight(Math.max(110, Math.min(230, Math.floor(spaceAbove))));
    } else {
      setDropUp(false);
      setMaxMenuHeight(Math.max(110, Math.min(230, Math.floor(spaceBelow))));
    }
  }, [options.length]);

  useEffect(() => {
    if (!open) return;
    computePlacement();

    const onOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    const onScrollOrResize = () => {
      computePlacement();
    };

    document.addEventListener('mousedown', onOutside);
    document.addEventListener('touchstart', onOutside, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onScrollOrResize);
    const scroller = wrapRef.current?.closest('.screen-scroll');
    if (scroller) scroller.addEventListener('scroll', onScrollOrResize, { passive: true });

    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('touchstart', onOutside);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onScrollOrResize);
      if (scroller) scroller.removeEventListener('scroll', onScrollOrResize);
    };
  }, [open, computePlacement]);

  // Ensure selected item is visible when opening
  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector('.cs-option.is-selected');
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [open]);

  function handleSelect(optValue) {
    setOpen(false);
    if (optValue !== value) {
      onChange(optValue);
    }
  }

  return (
    <div
      ref={wrapRef}
      className={`cs-wrap cs-${variant} ${open ? 'is-open' : ''} ${dropUp ? 'is-up' : ''} ${className}`}
    >
      <button
        id={id}
        type="button"
        disabled={disabled}
        className="cs-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => {
          if (disabled) return;
          if (!open) computePlacement();
          setOpen((v) => !v);
        }}
      >
        <span className="cs-trigger-label">
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          strokeWidth={2.2}
          className="cs-chevron"
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          role="listbox"
          className="cs-menu"
          style={{ maxHeight: maxMenuHeight }}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`cs-option ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => handleSelect(opt.value)}
                >
                  <span className="cs-option-text">
                    <span className="cs-option-label">{opt.label}</span>
                    {opt.sublabel && (
                      <span className="cs-option-sublabel">{opt.sublabel}</span>
                    )}
                  </span>
                  {isSelected && (
                    <Check size={15} strokeWidth={2.5} className="cs-check" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
