import React, { useState, useMemo, useEffect } from 'react';
import { Bookmark, Clock, ArrowRight } from 'lucide-react';
import ScreenHeader from '../components/ScreenHeader.jsx';
import HeritageImage from '../components/HeritageImage.jsx';
import { STORIES, STORY_CATEGORIES, HISTORICAL_TIMELINE } from '../data/stories.js';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function StoriesScreen() {
  const { current, navigate, goBack } = useNav();
  const { isStorySaved, toggleSavedStory } = useApp();

  const [category, setCategory] = useState('All');
  const [activeStoryId, setActiveStoryId] = useState(current.params?.storyId || null);

  useEffect(() => {
    if (current.params?.storyId) {
      setActiveStoryId(current.params.storyId);
    }
  }, [current.params?.storyId]);

  const filtered = useMemo(() => {
    if (category === 'All') return STORIES;
    return STORIES.filter((s) => s.category === category);
  }, [category]);

  const activeStory = STORIES.find((s) => s.id === activeStoryId) || null;

  // Story Reader View
  if (activeStory) {
    const saved = isStorySaved(activeStory.id);
    return (
      <div className="screen">
        <ScreenHeader
          title="Story Reader"
          subtitle={activeStory.readTime}
          variant="navy"
          onBack={() => {
            setActiveStoryId(null);
            if (current.params?.storyId) goBack('home');
          }}
          right={
            <button
              type="button"
              className="header-icon-btn"
              aria-label={saved ? 'Remove bookmark' : 'Save story'}
              onClick={() => toggleSavedStory(activeStory.id, activeStory.title)}
            >
              <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
            </button>
          }
        />

        <div className="screen-scroll reader-scroll">
          <div className="reader-media">
            <HeritageImage
              file={activeStory.imageFile}
              alt={activeStory.imageAlt}
              loading="eager"
            />
          </div>
          <div className="reader-body">
            <span className="eyebrow">
              {activeStory.category} &bull; {activeStory.era}
            </span>
            <h1 className="reader-title">{activeStory.title}</h1>
            <p className="reader-subtitle">{activeStory.subtitle}</p>
            <div className="reader-meta">
              <Clock size={13} aria-hidden="true" />
              <span>{activeStory.readTime}</span>
            </div>

            <div className="reader-paragraphs">
              {activeStory.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {activeStory.relatedSiteId && (
              <button
                type="button"
                className="btn btn-primary btn-block"
                onClick={() => navigate('place', { siteId: activeStory.relatedSiteId })}
              >
                Explore Related Site <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <ScreenHeader
        title="Historical Stories"
        subtitle="Essays & timeline of Pakistan"
        variant="navy"
        backFallback="home"
      />

      <div className="screen-scroll screen-padded">
        {/* Category Chips */}
        <div className="hscroll-row" style={{ marginBottom: 14 }} role="group" aria-label="Story categories">
          {STORY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-chip ${category === cat ? 'is-active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stories List */}
        <div className="story-list">
          {filtered.map((story) => {
            const saved = isStorySaved(story.id);
            return (
              <article
                key={story.id}
                className="story-card"
                onClick={() => setActiveStoryId(story.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveStoryId(story.id)}
              >
                <div className="story-card-media">
                  <HeritageImage file={story.imageFile} alt={story.imageAlt} />
                  <button
                    type="button"
                    className={`fav-circle-btn fav-sm card-badge-right ${saved ? 'is-fav' : ''}`}
                    aria-label={saved ? 'Remove bookmark' : 'Bookmark story'}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSavedStory(story.id, story.title);
                    }}
                  >
                    <Bookmark size={14} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
                  </button>
                </div>
                <div className="story-card-body">
                  <div className="site-card-meta">
                    <span>{story.category}</span>
                    <span>&bull;</span>
                    <span>{story.readTime}</span>
                  </div>
                  <h3>{story.title}</h3>
                  <p>{story.subtitle}</p>
                  <span className="story-read-link">
                    Read Essay <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Historical Timeline */}
        <section className="timeline-section">
          <span className="eyebrow">Chronology</span>
          <h2 className="section-title-sm" style={{ marginBottom: 14 }}>
            Historical Timeline
          </h2>
          <div className="timeline-list">
            {HISTORICAL_TIMELINE.map((item) => (
              <div key={item.era} className="timeline-item">
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-content">
                  <span className="timeline-era">{item.era}</span>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
