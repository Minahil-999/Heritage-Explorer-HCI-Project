import React, { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function ConfirmDialog() {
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
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={closeConfirm}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.75rem' }}>
          <AlertTriangle
            size={24}
            color={confirmState.danger ? '#8f2d2d' : '#D6AD60'}
            aria-hidden="true"
          />
          <h3 id="confirm-dialog-title" style={{ margin: 0 }}>
            {confirmState.title}
          </h3>
        </div>
        <p style={{ color: 'var(--color-brown-muted)', margin: 0 }}>{confirmState.message}</p>
        <div className="modal-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={closeConfirm}>
            Cancel
          </button>
          <button
            type="button"
            className={`btn btn-sm ${confirmState.danger ? 'btn-danger' : 'btn-primary'}`}
            onClick={() => {
              confirmState.onConfirm?.();
              closeConfirm();
            }}
          >
            {confirmState.confirmLabel || 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
}
