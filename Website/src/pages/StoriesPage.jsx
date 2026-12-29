import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, X, Bookmark } from 'lucide-react';
import { STORIES, STORY_CATEGORIES, HISTORICAL_TIMELINE } from '../data/stories.js';
import { useApp } from '../context/AppContext.jsx';
import HeritageImage from '../components/HeritageImage.jsx';

export default function StoriesPage() {
  const { isStorySaved, toggleSavedStory } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [readingStory, setReadingStory] = useState(null);

  useEffect(() => {
    if (!readingStory) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setReadingStory(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingStory]);

  const featured = STORIES.find((s) => s.featured) || STORIES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORIES.filter((story) => {
      if (category !== 'All' && story.category !== category) return false;
      if (!q) return true;
      return (
        story.title.toLowerCase().includes(q) ||
        story.subtitle.toLowerCase().includes(q) ||
        story.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Historical Stories</span>
          </nav>
          <h1>Historical Stories</h1>
          <p>
            Long-form essays and chronological timelines exploring ancient civilizations, Mughal
            craftsmanship, archaeological discoveries, and living traditions across Pakistan.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {/* Featured Story */}
          <article className="featured-story">
            <div className="featured-story-media">
              <HeritageImage file={featured.imageFile} alt={featured.imageAlt} width={1100} />
            </div>
            <div className="featured-story-body">
              <span className="eyebrow">Featured Story · {featured.era}</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{featured.title}</h2>
              <p style={{ color: 'var(--color-charcoal-soft)', marginBottom: '1.5rem' }}>
                {featured.subtitle}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setReadingStory(featured)}
                >
                  Read Story <ArrowRight size={16} aria-hidden="true" />
                </button>
                <span style={{ fontSize: '0.84rem', color: 'var(--color-slate-deep)' }}>
                  {featured.readTime}
                </span>
              </div>
            </div>
          </article>

          {/* Search & Category Filters */}
          <div className="toolbar">
            <div className="toolbar-row" style={{ marginBottom: '0.9rem' }}>
              <div className="search-field">
                <Search size={17} aria-hidden="true" />
                <label htmlFor="story-search" className="sr-only">Search historical stories</label>
                <input
                  id="story-search"
                  type="search"
                  className="form-input"
                  placeholder="Search stories by topic, civilization, or monument..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="chip-row" role="group" aria-label="Filter stories by category">
              {STORY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${category === cat ? 'active' : ''}`}
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>No stories match your filter</h3>
              <p>Try another keyword or switch back to all story categories.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
              >
                Show All Stories
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filtered.map((story) => (
                <article key={story.id} className="dest-card">
                  <div className="dest-card-media">
                    <HeritageImage file={story.imageFile} alt={story.imageAlt} width={800} />
                    <button
                      type="button"
                      className={`dest-fav-btn ${isStorySaved(story.id) ? 'is-fav' : ''}`}
                      aria-label={isStorySaved(story.id) ? `Remove ${story.title} from saved stories` : `Save ${story.title}`}
                      aria-pressed={isStorySaved(story.id)}
                      onClick={() => toggleSavedStory(story.id, story.title)}
                    >
                      <Bookmark
                        size={16}
                        fill={isStorySaved(story.id) ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  <div className="dest-card-body">
                    <div className="dest-card-meta">
                      <span>{story.category}</span>
                      <span>{story.readTime}</span>
                    </div>
                    <h3 className="dest-card-title">{story.title}</h3>
                    <p className="dest-card-desc">{story.subtitle}</p>
                    <div className="dest-card-footer">
                      <span style={{ fontSize: '0.8rem', color: 'var(--color-slate-deep)' }}>
                        {story.era}
                      </span>
                      <button
                        type="button"
                        className="text-link"
                        style={{ background: 'none', border: 'none', padding: 0 }}
                        onClick={() => setReadingStory(story)}
                      >
                        Read More <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Historical Timeline */}
          <div style={{ marginTop: '4.5rem', maxWidth: 820 }}>
            <span className="eyebrow">Chronology</span>
            <h2>Historical Timeline</h2>
            <p style={{ color: 'var(--color-charcoal-soft)' }}>
              A concise overview tracing four and a half millennia of architecture, scholarship, and
              living culture across Pakistan.
            </p>

            <div className="timeline">
              {HISTORICAL_TIMELINE.map((t) => (
                <div key={t.era} className="timeline-item">
                  <span className="timeline-era">{t.era}</span>
                  <h3 style={{ fontSize: '1.22rem', marginBottom: '0.3rem' }}>{t.title}</h3>
                  <p style={{ color: 'var(--color-charcoal-soft)', margin: 0, fontSize: '0.94rem' }}>
                    {t.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story Reader Modal */}
      {readingStory && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-reader-title"
          onClick={() => setReadingStory(null)}
        >
          <div
            className="modal-card modal-card-wide"
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.3rem' }}>
                  {readingStory.category} · {readingStory.era}
                </span>
                <h2 id="story-reader-title" style={{ margin: 0 }}>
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
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <Link
                  to={`/place/${readingStory.relatedSiteId}`}
                  className="btn btn-outline btn-sm"
                  onClick={() => setReadingStory(null)}
                >
                  Explore Related Place →
                </Link>
                <button
                  type="button"
                  className={`btn btn-sm ${isStorySaved(readingStory.id) ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => toggleSavedStory(readingStory.id, readingStory.title)}
                >
                  <Bookmark
                    size={14}
                    fill={isStorySaved(readingStory.id) ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  {isStorySaved(readingStory.id) ? 'Saved' : 'Save Story'}
                </button>
              </div>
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
