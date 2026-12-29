import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, MessageSquare, Pencil, Trash2, MapPin, Send } from 'lucide-react';
import { SITES, getSiteById } from '../data/sites.js';
import { useApp } from '../context/AppContext.jsx';
import HeritageImage from '../components/HeritageImage.jsx';

const RATING_LABELS = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

const EMPTY_STARS = [false, false, false, false, false];

function starsFromRating(value) {
  const count = Math.max(0, Math.min(5, Number(value) || 0));
  return EMPTY_STARS.map((_, idx) => idx < count);
}

function StarDisplay({ rating, size = 16 }) {
  return (
    <span
      className="reviews-stars-display"
      aria-label={`${rating} out of 5 stars`}
      role="img"
    >
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          size={size}
          fill={value <= rating ? 'currentColor' : 'none'}
          className={value <= rating ? 'is-filled' : 'is-empty'}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export default function ReviewsPage() {
  const { currentUser, reviews, addReview, updateReview, deleteReview, requestConfirm } = useApp();

  const [siteId, setSiteId] = useState(SITES[0].id);
  const [author, setAuthor] = useState(currentUser?.name || '');
  const [selectedStars, setSelectedStars] = useState(EMPTY_STARS);
  const [text, setText] = useState('');
  const rating = selectedStars.filter(Boolean).length;
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [filterSite, setFilterSite] = useState('all');

  useEffect(() => {
    if (currentUser?.name && !author && !editingId) {
      setAuthor(currentUser.name);
    }
  }, [currentUser, author, editingId]);

  const selectedSite = getSiteById(siteId) || SITES[0];

  const visibleReviews = useMemo(() => {
    const list =
      filterSite === 'all'
        ? reviews
        : reviews.filter((r) => r.siteId === filterSite);
    return [...list].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [reviews, filterSite]);

  const summary = useMemo(() => {
    const total = visibleReviews.length;
    const avg =
      total > 0
        ? visibleReviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / total
        : 0;
    const counts = [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: visibleReviews.filter((r) => Number(r.rating) === star).length,
    }));
    return { total, avg, counts };
  }, [visibleReviews]);

  const selectedSiteReviewCount = useMemo(
    () => reviews.filter((r) => r.siteId === siteId).length,
    [reviews, siteId]
  );

  function toggleStar(value) {
    const idx = value - 1;
    setSelectedStars((prev) => prev.map((on, i) => (i === idx ? !on : on)));
    if (errors.rating) setErrors((prev) => ({ ...prev, rating: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!siteId || !getSiteById(siteId)) {
      next.siteId = 'Please select a heritage destination.';
    }
    if (rating < 1 || rating > 5) {
      next.rating = 'Please select a rating from 1 to 5 stars.';
    }
    if (!text.trim()) {
      next.text = 'Please write your feedback or experience.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = { siteId, author, rating, text };
    if (editingId) {
      updateReview(editingId, payload);
      setEditingId(null);
    } else {
      addReview(payload);
    }

    if (filterSite !== 'all' && filterSite !== siteId) {
      setFilterSite(siteId);
    }

    setSelectedStars(EMPTY_STARS);
    setText('');
    setAuthor(currentUser?.name || '');
    setErrors({});
  }

  function startEdit(review) {
    setEditingId(review.id);
    setSiteId(review.siteId);
    setAuthor(review.author || '');
    setSelectedStars(starsFromRating(review.rating));
    setText(review.text || '');
    setErrors({});
    window.scrollTo({ top: 140, behavior: 'smooth' });
  }

  function cancelEdit() {
    setEditingId(null);
    setSelectedStars(EMPTY_STARS);
    setText('');
    setAuthor(currentUser?.name || '');
    setErrors({});
  }

  function confirmDelete(review) {
    const siteName = getSiteById(review.siteId)?.name || 'this destination';
    requestConfirm({
      title: 'Delete Review?',
      message: `Remove this review for ${siteName}?`,
      confirmLabel: 'Delete Review',
      danger: true,
      onConfirm: () => {
        deleteReview(review.id);
        if (editingId === review.id) cancelEdit();
      },
    });
  }

  const activeFilterName =
    filterSite === 'all'
      ? 'All Heritage Destinations'
      : getSiteById(filterSite)?.name || 'Selected Destination';

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Reviews &amp; Ratings</span>
          </nav>
          <h1>Reviews &amp; Ratings</h1>
          <p>
            Share your experience at Pakistan&apos;s heritage destinations, rate your visit from 1
            to 5 stars, and browse visitor feedback organized by destination. Preloaded entries
            marked <strong>Demo Review</strong> are sample reviews for demonstration—not verified
            real visitor feedback.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="split-layout">
            {/* Left Column: Submit / Edit Review Form */}
            <div className="panel panel-padded reviews-form-panel">
              <h2 style={{ fontSize: '1.45rem', marginBottom: '0.35rem' }}>
                {editingId ? 'Edit Your Review' : 'Write a Review'}
              </h2>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--color-charcoal-soft)',
                  marginBottom: '1.35rem',
                }}
              >
                Select a heritage destination and share your rating and impressions.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="rev-site" className="form-label">
                    Heritage Destination *
                  </label>
                  <select
                    id="rev-site"
                    className={`form-select ${errors.siteId ? 'is-invalid' : ''}`}
                    value={siteId}
                    onChange={(e) => {
                      setSiteId(e.target.value);
                      if (errors.siteId) setErrors((prev) => ({ ...prev, siteId: '' }));
                    }}
                  >
                    {SITES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {s.location}
                      </option>
                    ))}
                  </select>
                  {errors.siteId && <span className="form-error">{errors.siteId}</span>}
                </div>

                <div className="reviews-site-preview">
                  <div className="reviews-site-thumb">
                    <HeritageImage
                      file={selectedSite.imageFile}
                      alt={selectedSite.imageAlt}
                      width={260}
                    />
                  </div>
                  <div className="reviews-site-meta">
                    <strong>{selectedSite.name}</strong>
                    <span>
                      <MapPin size={12} aria-hidden="true" />
                      {selectedSite.location}
                    </span>
                    <small>{selectedSite.category}</small>
                  </div>
                </div>

                <div className="form-group">
                  <span id="rev-rating-label" className="form-label">
                    Your Rating *
                  </span>
                  <div
                    className="reviews-star-picker"
                    role="group"
                    aria-labelledby="rev-rating-label"
                  >
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = selectedStars[value - 1];
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={active}
                          aria-label={`Star ${value}`}
                          className={`reviews-star-btn ${active ? 'is-active' : ''}`}
                          onClick={() => toggleStar(value)}
                        >
                          <Star
                            size={24}
                            fill={active ? 'currentColor' : 'none'}
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                    <span className="reviews-rating-text" aria-live="polite">
                      {rating > 0
                        ? `${rating} ${rating === 1 ? 'Star' : 'Stars'} – ${RATING_LABELS[rating]}`
                        : 'Select 1 to 5 stars'}
                    </span>
                  </div>
                  {errors.rating && <span className="form-error">{errors.rating}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="rev-author" className="form-label">
                    Your Name (optional)
                  </label>
                  <input
                    id="rev-author"
                    type="text"
                    className="form-input"
                    placeholder="e.g., Ayesha Khan"
                    maxLength={80}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                  />
                  <span className="form-help">
                    Leave blank to post as Anonymous Visitor.
                  </span>
                </div>

                <div className="form-group">
                  <label htmlFor="rev-text" className="form-label">
                    Your Feedback / Experience *
                  </label>
                  <textarea
                    id="rev-text"
                    className={`form-textarea ${errors.text ? 'is-invalid' : ''}`}
                    placeholder={`What made your visit to ${selectedSite.name} memorable? Share tips, highlights, or impressions...`}
                    maxLength={1000}
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      if (errors.text) setErrors((prev) => ({ ...prev, text: '' }));
                    }}
                    required
                  />
                  <div className="reviews-textarea-foot">
                    {errors.text ? (
                      <span className="form-error" style={{ marginTop: 0 }}>
                        {errors.text}
                      </span>
                    ) : (
                      <span className="form-help" style={{ marginTop: 0 }}>
                        Your review is saved locally with this destination.
                      </span>
                    )}
                    <span className="reviews-char-count">{text.length}/1000</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    <Send size={15} aria-hidden="true" />
                    {editingId ? 'Save Changes' : 'Submit Review'}
                  </button>
                  {editingId && (
                    <button type="button" className="btn btn-outline" onClick={cancelEdit}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Right Column: Ratings Summary & Submitted Reviews */}
            <div>
              <div className="panel panel-padded reviews-summary-card">
                <div className="reviews-summary-score">
                  <strong>{summary.total > 0 ? summary.avg.toFixed(1) : '—'}</strong>
                  <StarDisplay rating={Math.round(summary.avg)} size={18} />
                  <span>
                    {summary.total} {summary.total === 1 ? 'review' : 'reviews'}
                  </span>
                </div>

                <div className="reviews-summary-dist">
                  <div className="reviews-summary-heading">{activeFilterName}</div>
                  {summary.counts.map(({ star, count }) => {
                    const pct = summary.total > 0 ? Math.round((count / summary.total) * 100) : 0;
                    return (
                      <div key={star} className="reviews-dist-row">
                        <span className="reviews-dist-label">{star} ★</span>
                        <div className="reviews-dist-track" aria-hidden="true">
                          <div className="reviews-dist-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="reviews-dist-count">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="reviews-filter-bar">
                <div className="chip-row" role="group" aria-label="Filter reviews">
                  <button
                    type="button"
                    className={`chip ${filterSite === 'all' ? 'active' : ''}`}
                    aria-pressed={filterSite === 'all'}
                    onClick={() => setFilterSite('all')}
                  >
                    All Destinations ({reviews.length})
                  </button>
                  <button
                    type="button"
                    className={`chip ${filterSite === siteId ? 'active' : ''}`}
                    aria-pressed={filterSite === siteId}
                    onClick={() => setFilterSite(siteId)}
                  >
                    {selectedSite.name} ({selectedSiteReviewCount})
                  </button>
                </div>

                <div className="reviews-filter-select-wrap">
                  <label htmlFor="rev-filter-site" className="sr-only">
                    Filter reviews by destination
                  </label>
                  <select
                    id="rev-filter-site"
                    className="form-select"
                    value={filterSite}
                    onChange={(e) => setFilterSite(e.target.value)}
                  >
                    <option value="all">Filter: All Destinations</option>
                    {SITES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {visibleReviews.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <MessageSquare size={24} aria-hidden="true" />
                  </div>
                  <h3>
                    {filterSite === 'all'
                      ? 'No reviews submitted yet'
                      : `No reviews for ${activeFilterName} yet`}
                  </h3>
                  <p>
                    {filterSite === 'all'
                      ? 'Be the first to choose a heritage destination, give a star rating, and share your experience.'
                      : 'Use the form to share the first rating and review for this destination.'}
                  </p>
                </div>
              ) : (
                <div>
                  {visibleReviews.map((review) => {
                    const site = getSiteById(review.siteId);
                    const formattedDate = review.createdAt
                      ? new Date(review.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })
                      : '';
                    return (
                      <article key={review.id} className="item-card reviews-item-card">
                        <div className="reviews-card-header">
                          <div>
                            <div className="reviews-card-badges">
                              {site ? (
                                <Link
                                  to={`/place/${site.id}`}
                                  className="tag tag-navy"
                                >
                                  {site.name}
                                </Link>
                              ) : (
                                <span className="tag tag-subtle">Heritage Destination</span>
                              )}
                              {review.isDemo && <span className="tag tag-demo">Demo Review</span>}
                            </div>
                            <div className="reviews-card-rating">
                              <StarDisplay rating={Number(review.rating)} size={15} />
                              <strong>{Number(review.rating)} / 5</strong>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
                            <button
                              type="button"
                              className="icon-btn"
                              aria-label={`Edit review for ${site?.name || 'destination'}`}
                              onClick={() => startEdit(review)}
                            >
                              <Pencil size={14} aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              className="icon-btn"
                              aria-label={`Delete review for ${site?.name || 'destination'}`}
                              onClick={() => confirmDelete(review)}
                            >
                              <Trash2 size={14} color="#9B352D" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <p className="reviews-card-text">{review.text}</p>

                        <div className="reviews-card-footer">
                          <strong>{review.author || 'Anonymous Visitor'}</strong>
                          <span>
                            {formattedDate}
                            {review.updatedAt ? ' · Edited' : ''}
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
