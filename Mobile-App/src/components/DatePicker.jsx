import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function pad2(n) {
  return String(n).padStart(2, '0');
}

function toIsoDate(year, monthIdx, day) {
  return `${year}-${pad2(monthIdx + 1)}-${pad2(day)}`;
}

function parseIsoDate(iso) {
  if (!iso || typeof iso !== 'string') return null;
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function formatReadableDate(iso) {
  const d = parseIsoDate(iso);
  if (!d) return '';
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getTodayStart() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/**
 * Elegant in-app Date Picker Calendar matching Heritage Explorer's theme.
 * Emits standard YYYY-MM-DD strings and stays strictly inside the phone screen.
 */
export default function DatePicker({
  id,
  value,
  onChange,
  hasError = false,
  placeholder = 'Select a visit date',
  minToday = true,
}) {
  const today = useMemo(() => getTodayStart(), []);
  const todayIso = useMemo(
    () => toIsoDate(today.getFullYear(), today.getMonth(), today.getDate()),
    [today]
  );

  const [open, setOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const [viewYear, setViewYear] = useState(() => {
    const parsed = parseIsoDate(value);
    return parsed ? parsed.getFullYear() : today.getFullYear();
  });
  const [viewMonth, setViewMonth] = useState(() => {
    const parsed = parseIsoDate(value);
    return parsed ? parsed.getMonth() : today.getMonth();
  });

  const wrapRef = useRef(null);

  // Sync displayed month when value changes externally (e.g., editing a saved plan)
  useEffect(() => {
    if (!value) return;
    const parsed = parseIsoDate(value);
    if (parsed) {
      setViewYear(parsed.getFullYear());
      setViewMonth(parsed.getMonth());
    }
  }, [value]);

  const computePlacement = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const phoneEl =
      el.closest('.phone-viewport') ||
      el.closest('.phone-fullscreen') ||
      document.documentElement;
    const bound = phoneEl.getBoundingClientRect();
    const spaceBelow = bound.bottom - rect.bottom - 10;
    const spaceAbove = rect.top - bound.top - 10;
    // Flip upward only when insufficient room below AND more room above
    if (spaceBelow < 325 && spaceAbove > spaceBelow) {
      setDropUp(true);
    } else {
      setDropUp(false);
    }
  }, []);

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
    const onReflow = () => computePlacement();

    document.addEventListener('mousedown', onOutside);
    document.addEventListener('touchstart', onOutside, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onReflow);
    const scroller = wrapRef.current?.closest('.screen-scroll');
    if (scroller) scroller.addEventListener('scroll', onReflow, { passive: true });

    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('touchstart', onOutside);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onReflow);
      if (scroller) scroller.removeEventListener('scroll', onReflow);
    };
  }, [open, computePlacement]);

  // Build 42-cell (6-week) calendar grid for consistent clean height
  const cells = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

    const list = [];

    // Leading days from previous month
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      const d = new Date(viewYear, viewMonth - 1, day);
      list.push({
        iso: toIsoDate(d.getFullYear(), d.getMonth(), d.getDate()),
        day,
        inMonth: false,
        dateObj: d,
      });
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(viewYear, viewMonth, day);
      list.push({
        iso: toIsoDate(viewYear, viewMonth, day),
        day,
        inMonth: true,
        dateObj: d,
      });
    }

    // Trailing days from next month to fill 42 cells (6 rows × 7 columns)
    const remaining = 42 - list.length;
    for (let day = 1; day <= remaining; day++) {
      const d = new Date(viewYear, viewMonth + 1, day);
      list.push({
        iso: toIsoDate(d.getFullYear(), d.getMonth(), d.getDate()),
        day,
        inMonth: false,
        dateObj: d,
      });
    }

    return list;
  }, [viewYear, viewMonth]);

  function goPrevMonth(e) {
    e.stopPropagation();
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function goNextMonth(e) {
    e.stopPropagation();
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  function handleSelect(cell) {
    if (minToday && cell.dateObj < today) return;
    onChange(cell.iso);
    setViewYear(cell.dateObj.getFullYear());
    setViewMonth(cell.dateObj.getMonth());
    setOpen(false);
  }

  function handleToday() {
    onChange(todayIso);
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setOpen(false);
  }

  function handleClear() {
    onChange('');
    setOpen(false);
  }

  return (
    <div
      ref={wrapRef}
      className={`dp-wrap ${open ? 'is-open' : ''} ${dropUp ? 'is-up' : ''}`}
    >
      <button
        id={id}
        type="button"
        className={`dp-trigger ${hasError ? 'has-error' : ''} ${value ? 'has-value' : ''}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={value ? `Planned date: ${formatReadableDate(value)}` : placeholder}
        onClick={() => {
          if (!open) computePlacement();
          setOpen((v) => !v);
        }}
      >
        <CalendarIcon size={16} className="dp-trigger-icon" aria-hidden="true" />
        <span className="dp-trigger-text">
          {value ? formatReadableDate(value) : placeholder}
        </span>
        <ChevronDown size={16} strokeWidth={2.2} className="dp-trigger-chevron" aria-hidden="true" />
      </button>

      {open && (
        <div
          className="dp-popover"
          role="dialog"
          aria-label="Choose planned visit date"
        >
          {/* Midnight Navy Header Bar */}
          <div className="dp-header">
            <button
              type="button"
              className="dp-nav-btn"
              aria-label="Previous month"
              onClick={goPrevMonth}
            >
              <ChevronLeft size={17} strokeWidth={2.3} aria-hidden="true" />
            </button>

            <div className="dp-month-label">
              <span className="dp-month-name">{MONTHS[viewMonth]}</span>
              <span className="dp-year-num">{viewYear}</span>
            </div>

            <button
              type="button"
              className="dp-nav-btn"
              aria-label="Next month"
              onClick={goNextMonth}
            >
              <ChevronRight size={17} strokeWidth={2.3} aria-hidden="true" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="dp-weekdays" aria-hidden="true">
            {WEEKDAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          {/* Day Grid */}
          <div className="dp-grid" role="grid">
            {cells.map((cell) => {
              const isPast = minToday && cell.dateObj < today;
              const isToday = cell.iso === todayIso;
              const isSelected = cell.iso === value;

              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={isPast}
                  className={[
                    'dp-day',
                    !cell.inMonth ? 'is-outside' : '',
                    isPast ? 'is-disabled' : '',
                    isToday ? 'is-today' : '',
                    isSelected ? 'is-selected' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-label={formatReadableDate(cell.iso)}
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(cell)}
                >
                  <span>{cell.day}</span>
                  {isToday && !isSelected && <i className="dp-today-dot" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {/* Compact Footer Actions */}
          <div className="dp-footer">
            <button type="button" className="dp-footer-btn dp-clear-btn" onClick={handleClear}>
              Clear
            </button>
            <button type="button" className="dp-footer-btn dp-today-btn" onClick={handleToday}>
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
