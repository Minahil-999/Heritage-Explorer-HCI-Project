import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Pencil, Trash2, Calendar } from 'lucide-react';
import { SITES, getSiteById } from '../data/sites.js';
import { useApp } from '../context/AppContext.jsx';

export default function VisitPlannerPage() {
  const [searchParams] = useSearchParams();
  const { plans, addPlan, updatePlan, deletePlan, requestConfirm } = useApp();

  const initialSite =
    searchParams.get('site') && getSiteById(searchParams.get('site'))
      ? searchParams.get('site')
      : SITES[0].id;

  const [editingId, setEditingId] = useState(null);
  const [siteId, setSiteId] = useState(initialSite);
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const paramSite = searchParams.get('site');
    if (paramSite && getSiteById(paramSite) && !editingId) {
      setSiteId(paramSite);
    }
  }, [searchParams, editingId]);

  const selectedSite = getSiteById(siteId) || SITES[0];

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!siteId) next.siteId = 'Please select a destination.';
    if (!date) next.date = 'Please choose a planned visit date.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = { siteId, date, notes: notes.trim() };
    if (editingId) {
      updatePlan(editingId, payload);
      setEditingId(null);
    } else {
      addPlan(payload);
    }
    setDate('');
    setNotes('');
    setErrors({});
  }

  function startEdit(plan) {
    setEditingId(plan.id);
    setSiteId(plan.siteId);
    setDate(plan.date);
    setNotes(plan.notes || '');
    setErrors({});
    window.scrollTo({ top: 140, behavior: 'smooth' });
  }

  function cancelEdit() {
    setEditingId(null);
    setDate('');
    setNotes('');
    setErrors({});
  }

  function confirmDelete(plan) {
    const name = getSiteById(plan.siteId)?.name || 'this destination';
    requestConfirm({
      title: 'Delete Visit Plan?',
      message: `Remove your planned visit to ${name} on ${plan.date}?`,
      confirmLabel: 'Delete Plan',
      danger: true,
      onConfirm: () => {
        deletePlan(plan.id);
        if (editingId === plan.id) cancelEdit();
      },
    });
  }

  const sorted = [...plans].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Visit Planner</span>
          </nav>
          <h1>Visit Planner</h1>
          <p>
            Select destinations, choose planned dates, and keep personal notes saved locally in
            your browser. No live ticket bookings or payments are performed here.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="split-layout">
            <div className="panel panel-padded">
              <h2 style={{ fontSize: '1.45rem', marginBottom: '0.35rem' }}>
                {editingId ? 'Edit Visit Plan' : 'Add a Visit Plan'}
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-soft)', marginBottom: '1.4rem' }}>
                Keep track of destinations you intend to explore.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="vp-site" className="form-label">Heritage Destination *</label>
                  <select
                    id="vp-site"
                    className={`form-select ${errors.siteId ? 'is-invalid' : ''}`}
                    value={siteId}
                    onChange={(e) => setSiteId(e.target.value)}
                  >
                    {SITES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.location}
                      </option>
                    ))}
                  </select>
                  {errors.siteId && <span className="form-error">{errors.siteId}</span>}
                </div>

                <div
                  style={{
                    background: 'var(--color-cream)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 4,
                    padding: '0.85rem 1rem',
                    marginBottom: '1.25rem',
                    fontSize: '0.84rem',
                    color: 'var(--color-charcoal-soft)',
                  }}
                >
                  <strong style={{ color: 'var(--color-navy)', display: 'block', marginBottom: 4 }}>
                    Best Time to Visit {selectedSite.name}
                  </strong>
                  {selectedSite.bestTime}
                </div>

                <div className="form-group">
                  <label htmlFor="vp-date" className="form-label">Planned Visit Date *</label>
                  <input
                    id="vp-date"
                    type="date"
                    className={`form-input ${errors.date ? 'is-invalid' : ''}`}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                  {errors.date && <span className="form-error">{errors.date}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="vp-notes" className="form-label">Notes (optional)</label>
                  <textarea
                    id="vp-notes"
                    className="form-textarea"
                    placeholder="e.g., Arrive early, bring camera, pair with nearby museum..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    {editingId ? 'Save Changes' : 'Save Visit Plan'}
                  </button>
                  {editingId && (
                    <button type="button" className="btn btn-outline" onClick={cancelEdit}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div>
              <h2 style={{ fontSize: '1.45rem', marginBottom: '1.25rem' }}>
                Saved Plans ({sorted.length})
              </h2>

              {sorted.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <Calendar size={24} aria-hidden="true" />
                  </div>
                  <h3>No plans saved yet</h3>
                  <p>Select a destination and planned date to begin building your itinerary.</p>
                </div>
              ) : (
                sorted.map((plan) => {
                  const site = getSiteById(plan.siteId);
                  return (
                    <article key={plan.id} className="item-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem' }}>
                        <div>
                          <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.09em', fontWeight: 700, color: 'var(--color-terracotta)' }}>
                            {plan.date}
                          </span>
                          <h3 style={{ margin: '0.15rem 0' }}>
                            {site ? <Link to={`/place/${site.id}`}>{site.name}</Link> : 'Destination'}
                          </h3>
                          <div style={{ fontSize: '0.84rem', color: 'var(--color-slate-deep)' }}>
                            {site?.location}
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            type="button"
                            className="icon-btn"
                            aria-label={`Edit plan for ${site?.name}`}
                            onClick={() => startEdit(plan)}
                          >
                            <Pencil size={14} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            aria-label={`Delete plan for ${site?.name}`}
                            onClick={() => confirmDelete(plan)}
                          >
                            <Trash2 size={14} color="#9B352D" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {plan.notes && (
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-soft)', margin: '0.65rem 0 0' }}>
                          {plan.notes}
                        </p>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
