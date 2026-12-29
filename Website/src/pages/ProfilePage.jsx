import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Bookmark, Calendar, Trash2, ArrowRight, Pencil, X } from 'lucide-react';
import { SITES, getSiteById } from '../data/sites.js';
import { STORIES } from '../data/stories.js';
import { useApp } from '../context/AppContext.jsx';
import HeritageImage from '../components/HeritageImage.jsx';

export default function ProfilePage() {
  const {
    favorites,
    savedStories,
    plans,
    removeFavorite,
    removeSavedStory,
    deletePlan,
    requestConfirm,
  } = useApp();

  const [readingStory, setReadingStory] = useState(null);

  useEffect(() => {
    if (!readingStory) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setReadingStory(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingStory]);

  const savedDestinationList = SITES.filter((site) => favorites.includes(site.id));
  const savedStoryList = STORIES.filter((story) => savedStories.includes(story.id));
  const sortedPlans = [...plans].sort((a, b) => a.date.localeCompare(b.date));

  function confirmRemoveDestination(site) {
    requestConfirm({
      title: 'Remove Saved Destination?',
      message: `Remove ${site.name} from your saved destinations?`,
      confirmLabel: 'Remove',
      danger: false,
      onConfirm: () => removeFavorite(site.id, site.name),
    });
  }

  function confirmRemoveStory(story) {
    requestConfirm({
      title: 'Remove Saved Story?',
      message: `Remove "${story.title}" from your saved stories?`,
      confirmLabel: 'Remove',
      danger: false,
      onConfirm: () => removeSavedStory(story.id, story.title),
    });
  }

  function confirmDeletePlan(plan) {
    const name = getSiteById(plan.siteId)?.name || 'this destination';
    requestConfirm({
      title: 'Delete Visit Plan?',
      message: `Remove your planned visit to ${name} on ${plan.date}?`,
      confirmLabel: 'Delete Plan',
      danger: true,
      onConfirm: () => deletePlan(plan.id),
    });
  }

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Favorites</span>
          </nav>
          <h1>Favorites</h1>
          <p>Your saved destinations, saved stories, and planned heritage visits.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {/* Summary Stats for the 3 sections */}
          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            <a href="#saved-destinations" className="stat-tile">
              <strong>{savedDestinationList.length}</strong>
              <span>Saved Destinations</span>
            </a>
            <a href="#saved-stories" className="stat-tile">
              <strong>{savedStoryList.length}</strong>
              <span>Saved Stories</span>
            </a>
            <a href="#visit-plans" className="stat-tile">
              <strong>{sortedPlans.length}</strong>
              <span>Visit Plans</span>
            </a>
          </div>

          {/* 1. Saved Destinations */}
          <section id="saved-destinations" className="panel panel-padded" style={{ marginBottom: '2rem' }}>
            <div className="section-header" style={{ marginBottom: '1.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.55rem', marginBottom: '0.25rem' }}>Saved Destinations</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-soft)', margin: 0 }}>
                  Heritage places you have bookmarked for future exploration.
                </p>
              </div>
              <Link to="/favorites/all" className="text-link">
                View All Favorites <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {savedDestinationList.length === 0 ? (
              <div className="empty-state" style={{ padding: '2.5rem 1.25rem' }}>
                <div className="empty-state-icon">
                  <Heart size={22} aria-hidden="true" />
                </div>
                <h3>No saved destinations yet</h3>
                <p>Explore Pakistan&apos;s heritage sites and tap the heart icon to save them here.</p>
                <Link to="/explore" className="btn btn-primary btn-sm">
                  Explore Heritage <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="grid-3">
                {savedDestinationList.map((site) => (
                  <article key={site.id} className="dest-card">
                    <div className="dest-card-media">
                      <Link to={`/place/${site.id}`}>
                        <HeritageImage file={site.imageFile} alt={site.imageAlt} width={900} />
                      </Link>
                    </div>
                    <div className="dest-card-body">
                      <div className="dest-card-meta">
                        <span>{site.location}</span>
                        <span>{site.category}</span>
                      </div>
                      <h3 className="dest-card-title">
                        <Link to={`/place/${site.id}`}>{site.name}</Link>
                      </h3>
                      <div className="dest-card-footer" style={{ marginTop: 'auto' }}>
                        <Link to={`/place/${site.id}`} className="text-link">
                          View Details <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          style={{ color: 'var(--color-error)' }}
                          onClick={() => confirmRemoveDestination(site)}
                        >
                          <Trash2 size={14} aria-hidden="true" /> Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* 2. Saved Stories */}
          <section id="saved-stories" className="panel panel-padded" style={{ marginBottom: '2rem' }}>
            <div className="section-header" style={{ marginBottom: '1.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.55rem', marginBottom: '0.25rem' }}>Saved Stories</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-soft)', margin: 0 }}>
                  Historical essays and features you have saved to read later.
                </p>
              </div>
              <Link to="/stories" className="text-link">
                Browse Stories <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {savedStoryList.length === 0 ? (
              <div className="empty-state" style={{ padding: '2.5rem 1.25rem' }}>
                <div className="empty-state-icon">
                  <Bookmark size={22} aria-hidden="true" />
                </div>
                <h3>No saved stories yet</h3>
                <p>Visit Historical Stories and click the bookmark icon on any story to save it here.</p>
                <Link to="/stories" className="btn btn-primary btn-sm">
                  Explore Stories <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="grid-3">
                {savedStoryList.map((story) => (
                  <article key={story.id} className="dest-card">
                    <div className="dest-card-media">
                      <HeritageImage file={story.imageFile} alt={story.imageAlt} width={800} />
                    </div>
                    <div className="dest-card-body">
                      <div className="dest-card-meta">
                        <span>{story.category}</span>
                        <span>{story.readTime}</span>
                      </div>
                      <h3 className="dest-card-title">{story.title}</h3>
                      <p className="dest-card-desc">{story.subtitle}</p>
                      <div className="dest-card-footer">
                        <button
                          type="button"
                          className="text-link"
                          style={{ background: 'none', border: 'none', padding: 0 }}
                          onClick={() => setReadingStory(story)}
                        >
                          Read Story <ArrowRight size={14} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          style={{ color: 'var(--color-error)' }}
                          onClick={() => confirmRemoveStory(story)}
                        >
                          <Trash2 size={14} aria-hidden="true" /> Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* 3. Visit Plans */}
          <section id="visit-plans" className="panel panel-padded">
            <div className="section-header" style={{ marginBottom: '1.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.55rem', marginBottom: '0.25rem' }}>Visit Plans</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-soft)', margin: 0 }}>
                  Your scheduled visits and personal itinerary notes.
                </p>
              </div>
              <Link to="/planner" className="text-link">
                Open Visit Planner <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            {sortedPlans.length === 0 ? (
              <div className="empty-state" style={{ padding: '2.5rem 1.25rem' }}>
                <div className="empty-state-icon">
                  <Calendar size={22} aria-hidden="true" />
                </div>
                <h3>No visit plans yet</h3>
                <p>Use the Visit Planner to choose destinations, dates, and personal notes.</p>
                <Link to="/planner" className="btn btn-primary btn-sm">
                  Create Visit Plan <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div>
                {sortedPlans.map((plan) => {
                  const site = getSiteById(plan.siteId);
                  return (
                    <article key={plan.id} className="item-card" style={{ background: 'var(--color-cream)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.35rem' }}>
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
                          <Link
                            to={site ? `/planner?site=${encodeURIComponent(site.id)}` : '/planner'}
                            className="icon-btn"
                            aria-label={`Open planner for ${site?.name || 'destination'}`}
                          >
                            <Pencil size={14} aria-hidden="true" />
                          </Link>
                          <button
                            type="button"
                            className="icon-btn"
                            aria-label={`Delete plan for ${site?.name || 'destination'}`}
                            onClick={() => confirmDeletePlan(plan)}
                          >
                            <Trash2 size={14} color="#9B352D" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {plan.notes && (
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-soft)', margin: '0.5rem 0 0' }}>
                          {plan.notes}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </section>

      {/* Story Reader Modal */}
      {readingStory && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="favorites-story-title"
          onClick={() => setReadingStory(null)}
        >
          <div className="modal-card modal-card-wide" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.3rem' }}>
                  {readingStory.category} · {readingStory.era}
                </span>
                <h2 id="favorites-story-title" style={{ margin: 0 }}>
                  {readingStory.title}
                </h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close story reader"
                onClick={() => setReadingStory(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', borderRadius: 4, marginBottom: '1.5rem' }}>
              <HeritageImage file={readingStory.imageFile} alt={readingStory.imageAlt} width={1100} />
            </div>

            {readingStory.paragraphs.map((para, i) => (
              <p key={i} style={{ fontSize: '1rem', lineHeight: 1.8, color: 'var(--color-charcoal)' }}>
                {para}
              </p>
            ))}

            <div className="modal-actions" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <Link
                to={`/place/${readingStory.relatedSiteId}`}
                className="btn btn-outline btn-sm"
                onClick={() => setReadingStory(null)}
              >
                Explore Related Place →
              </Link>
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() => setReadingStory(null)}
              >
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
