import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import HeritageImage from './HeritageImage.jsx';

export function ToastHost() {
  const { toasts, dismissToast } = useApp();
  if (!toasts.length) return null;

  return (
    <div className="toast-host" role="status" aria-live="polite">
      {toasts.map((t) => {
        const Icon =
          t.type === 'success'
            ? CheckCircle2
            : t.type === 'error'
            ? AlertCircle
            : Info;
        return (
          <div key={t.id} className={`app-toast app-toast-${t.type}`}>
            <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
            <span className="app-toast-msg">{t.message}</span>
            <button
              type="button"
              className="app-toast-close"
              aria-label="Dismiss notification"
              onClick={() => dismissToast(t.id)}
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function ConfirmModal() {
  const { confirmState, closeConfirm } = useApp();

  useEffect(() => {
    if (!confirmState) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeConfirm();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmState, closeConfirm]);

  if (!confirmState) return null;

  return (
    <div className="app-modal-backdrop" role="dialog" aria-modal="true" onClick={closeConfirm}>
      <div className="app-modal-card" onClick={(e) => e.stopPropagation()}>
        <h3 className="app-modal-title">{confirmState.title}</h3>
        <p className="app-modal-text">{confirmState.message}</p>
        <div className="app-modal-actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={closeConfirm}
          >
            {confirmState.cancelLabel || 'Cancel'}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${confirmState.danger ? 'btn-danger' : 'btn-primary'}`}
            onClick={() => {
              const fn = confirmState.onConfirm;
              closeConfirm();
              if (fn) fn();
            }}
          >
            {confirmState.confirmLabel || 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function LightboxModal() {
  const { lightboxItem, closeLightbox } = useApp();

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem, closeLightbox]);

  if (!lightboxItem) return null;

  return (
    <div
      className="app-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={lightboxItem.caption || 'Photograph view'}
      onClick={closeLightbox}
    >
      <div className="app-lightbox-top" onClick={(e) => e.stopPropagation()}>
        <span className="app-lightbox-badge">{lightboxItem.source || 'Verified Heritage Photo'}</span>
        <button
          type="button"
          className="app-lightbox-close"
          aria-label="Close photo viewer"
          onClick={closeLightbox}
        >
          <X size={20} />
        </button>
      </div>
      <div className="app-lightbox-media" onClick={(e) => e.stopPropagation()}>
        <HeritageImage
          file={lightboxItem.file}
          alt={lightboxItem.caption || lightboxItem.alt || 'Heritage photograph'}
          loading="eager"
        />
      </div>
      {lightboxItem.caption && (
        <div className="app-lightbox-caption" onClick={(e) => e.stopPropagation()}>
          <p>{lightboxItem.caption}</p>
        </div>
      )}
    </div>
  );
}
