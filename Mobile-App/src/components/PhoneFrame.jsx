import React, { useState, useEffect } from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

const FRAME_OUTER_W = 446; // 418px screen + 14px bezel each side (~7% larger than 390px class)
const FRAME_OUTER_H = 896; // 868px screen + 14px bezel each side

function formatClock(date) {
  const h = date.getHours();
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

export default function PhoneFrame({ statusBarTone = 'dark', children }) {
  const [scale, setScale] = useState(1);
  const [isMobileView, setIsMobileView] = useState(false);
  const [clock, setClock] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const computeScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw <= 520) {
        setIsMobileView(true);
        setScale(1);
        return;
      }
      setIsMobileView(false);
      // Leave comfortable studio breathing margin vertically & horizontally
      const scaleW = (vw - 48) / FRAME_OUTER_W;
      const scaleH = (vh - 36) / FRAME_OUTER_H;
      const next = Math.min(scaleW, scaleH, 1.04);
      setScale(Math.max(0.55, Number(next.toFixed(3))));
    };

    computeScale();
    window.addEventListener('resize', computeScale);
    return () => window.removeEventListener('resize', computeScale);
  }, []);

  useEffect(() => {
    const tick = () => setClock(formatClock(new Date()));
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  if (isMobileView) {
    return (
      <div className="phone-fullscreen">
        <div className={`phone-statusbar phone-statusbar-${statusBarTone}`}>
          <span className="sb-time">{clock}</span>
          <span className="sb-icons" aria-hidden="true">
            <Signal size={13} strokeWidth={2.2} />
            <Wifi size={13} strokeWidth={2.2} />
            <BatteryFull size={16} strokeWidth={2} />
          </span>
        </div>
        <div className="phone-viewport">{children}</div>
      </div>
    );
  }

  return (
    <div className="phone-stage">
      {/* Soft decorative ambient accents behind phone */}
      <div className="stage-glow stage-glow-1" aria-hidden="true" />
      <div className="stage-glow stage-glow-2" aria-hidden="true" />

      <div
        className="phone-scaler"
        style={{
          width: Math.round(FRAME_OUTER_W * scale),
          height: Math.round(FRAME_OUTER_H * scale),
        }}
      >
        <div
          className="phone-device"
          style={{
            width: FRAME_OUTER_W,
            height: FRAME_OUTER_H,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {/* Side hardware buttons */}
          <span className="hw-btn hw-vol-up" aria-hidden="true" />
          <span className="hw-btn hw-vol-down" aria-hidden="true" />
          <span className="hw-btn hw-power" aria-hidden="true" />

          {/* Subtle top earpiece speaker slit inside bezel */}
          <div className="phone-bezel-top" aria-hidden="true">
            <span className="phone-speaker" />
          </div>

          {/* Active Bright Screen */}
          <div className="phone-screen">
            {/* Subtle pinhole camera + live status bar */}
            <div className={`phone-statusbar phone-statusbar-${statusBarTone}`}>
              <span className="sb-time">{clock}</span>
              <span className="sb-cam" aria-hidden="true" />
              <span className="sb-icons" aria-hidden="true">
                <Signal size={13} strokeWidth={2.2} />
                <Wifi size={13} strokeWidth={2.2} />
                <BatteryFull size={16} strokeWidth={2} />
              </span>
            </div>

            {/* Mobile Application Content */}
            <div className="phone-viewport">{children}</div>

            {/* Bottom Home Gesture Bar */}
            <div className={`phone-home-bar phone-home-bar-${statusBarTone}`} aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
