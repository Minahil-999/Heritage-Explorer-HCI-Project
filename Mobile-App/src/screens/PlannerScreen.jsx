import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Pencil, Trash2, MapPin, Plus, Sun } from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader.jsx';
import CustomSelect from '../components/CustomSelect.jsx';
import DatePicker from '../components/DatePicker.jsx';
import { SITES, getSiteById } from '../data/sites.js';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function PlannerScreen() {
  const { current, navigate } = useNav();
  const { plans, addPlan, updatePlan, deletePlan, requestConfirm } = useApp();
  const scrollRef = useRef(null);

  const initialSite =
    current.params?.siteId && getSiteById(current.params.siteId)
      ? current.params.siteId
      : SITES[0].id;

  const [editingId, setEditingId] = useState(null);
  const [siteId, setSiteId] = useState(initialSite);
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (current.params?.siteId && getSiteById(current.params.siteId) && !editingId) {
      setSiteId(current.params.siteId);
    }
  }, [current.params?.siteId, editingId]);

  const selectedSite = getSiteById(siteId) || SITES[0];
  const sortedPlans = [...plans].sort((a, b) => a.date.localeCompare(b.date));

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!siteId) next.siteId = 'Please choose a heritage destination.';
    if (!date) next.date = 'Please select a visit date.';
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
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEdit() {
    setEditingId(null);
    setDate('');
    setNotes('');
    setErrors({});
  }

  function confirmDelete(plan) {
    const site = getSiteById(plan.siteId);
    requestConfirm({
      title: 'Delete Visit Plan?',
      message: `Remove your planned visit to ${site?.name || 'this site'} on ${plan.date}?`,
      confirmLabel: 'Delete',
      danger: true,
      onConfirm: () => {
        deletePlan(plan.id);
        if (editingId === plan.id) cancelEdit();
      },
    });
  }

  return (
    <div className="screen">
      <ScreenHeader
        title="Visit Planner"
        subtitle={`${sortedPlans.length} saved ${sortedPlans.length === 1 ? 'plan' : 'plans'}`}
        variant="navy"
        backFallback="home"
      />

      <div className="screen-scroll screen-padded" ref={scrollRef}>
        {/* Form Card */}
        <section className="panel-card">
          <h2 className="panel-title">
            {editingId ? 'Edit Visit Plan' : 'Schedule a Visit'}
          </h2>
          <p className="panel-sub">
            Organize dates and personal reminders saved locally on your device.
          </p>

          <form onSubmit={handleSubmit} noValidate className="planner-form">
            <div className="field-group">
              <label htmlFor="pl-site" className="field-label">Destination</label>
              <CustomSelect
                id="pl-site"
                variant="light"
                ariaLabel="Choose heritage destination"
                value={siteId}
                onChange={setSiteId}
                options={SITES.map((s) => ({
                  value: s.id,
                  label: s.name,
                  sublabel: s.location,
                }))}
              />
              {errors.siteId && <span className="field-error">{errors.siteId}</span>}
            </div>

            <div className="best-time-box">
              <Sun size={15} aria-hidden="true" />
              <div>
                <strong>Best time for {selectedSite.name}</strong>
                <span>{selectedSite.bestTime}</span>
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="pl-date" className="field-label">Planned Date *</label>
              <DatePicker
                id="pl-date"
                value={date}
                hasError={Boolean(errors.date)}
                onChange={(nextDate) => {
                  setDate(nextDate);
                  if (errors.date) setErrors((p) => ({ ...p, date: '' }));
                }}
              />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="pl-notes" className="field-label">Notes (optional)</label>
              <textarea
                id="pl-notes"
                rows={3}
                className="mobile-textarea"
                placeholder="e.g., Arrive early for sunset light, bring camera..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="planner-btn-row">
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                {editingId ? (
                  'Save Changes'
                ) : (
                  <>
                    <Plus size={16} aria-hidden="true" /> Add Visit Plan
                  </>
                )}
              </button>
              {editingId && (
                <button type="button" className="btn btn-outline" onClick={cancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Saved Plans List */}
        <section style={{ marginTop: 18 }}>
          <h2 className="section-title-sm" style={{ marginBottom: 10 }}>
            My Planned Visits ({sortedPlans.length})
          </h2>

          {sortedPlans.length === 0 ? (
            <div className="empty-card">
              <div className="empty-icon">
                <Calendar size={22} aria-hidden="true" />
              </div>
              <h3>No plans yet</h3>
              <p>Pick a destination and date above to build your itinerary.</p>
            </div>
          ) : (
            <div className="plan-list">
              {sortedPlans.map((plan) => {
                const site = getSiteById(plan.siteId);
                return (
                  <article key={plan.id} className="plan-card">
                    <div className="plan-card-top">
                      <div>
                        <span className="plan-date-badge">{plan.date}</span>
                        <h3
                          className="plan-site-name"
                          onClick={() => site && navigate('place', { siteId: site.id })}
                        >
                          {site?.name || 'Heritage Site'}
                        </h3>
                        <span className="plan-site-loc">
                          <MapPin size={12} aria-hidden="true" /> {site?.location}
                        </span>
                      </div>
                      <div className="plan-card-actions">
                        <button
                          type="button"
                          className="mini-icon-btn"
                          aria-label={`Edit plan for ${site?.name}`}
                          onClick={() => startEdit(plan)}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="mini-icon-btn danger"
                          aria-label={`Delete plan for ${site?.name}`}
                          onClick={() => confirmDelete(plan)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                    {plan.notes && <p className="plan-notes">{plan.notes}</p>}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
