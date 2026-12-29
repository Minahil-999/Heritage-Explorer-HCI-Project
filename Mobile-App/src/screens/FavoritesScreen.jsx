import React, { useState } from 'react';
import { ChevronLeft, Heart, Bookmark, Calendar, Trash2, MapPin, ArrowRight, Pencil } from 'lucide-react';
import HeritageImage from '../components/HeritageImage.jsx';
import { SITES, getSiteById } from '../data/sites.js';
import { STORIES } from '../data/stories.js';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function FavoritesScreen() {
  const {
    favorites,
    savedStories,
    plans,
    removeFavorite,
    removeSavedStory,
    deletePlan,
    requestConfirm,
  } = useApp();
  const { navigate, switchTab, goBack } = useNav();

  const [tab, setTab] = useState('sites');

  const favSites = SITES.filter((s) => favorites.includes(s.id));
  const favStories = STORIES.filter((st) => savedStories.includes(st.id));
  const sortedPlans = [...plans].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="screen">
      <header className="explore-header" style={{ paddingBottom: 12 }}>
        <div className="screen-header-left">
          <button
            type="button"
            className="header-back-btn header-back-btn-navy"
            aria-label="Go back"
            onClick={() => goBack('home')}
          >
            <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
          </button>
          <div>
            <h1 className="explore-title">My Favorites</h1>
            <p className="explore-sub">
              {favSites.length} sites &bull; {favStories.length} stories &bull; {sortedPlans.length} plans
            </p>
          </div>
        </div>

        <div className="segmented-tabs seg-dark" role="tablist" style={{ marginTop: 12 }}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'sites'}
            className={`seg-tab ${tab === 'sites' ? 'is-active' : ''}`}
            onClick={() => setTab('sites')}
          >
            Sites ({favSites.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'stories'}
            className={`seg-tab ${tab === 'stories' ? 'is-active' : ''}`}
            onClick={() => setTab('stories')}
          >
            Stories ({favStories.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'plans'}
            className={`seg-tab ${tab === 'plans' ? 'is-active' : ''}`}
            onClick={() => setTab('plans')}
          >
            Plans ({sortedPlans.length})
          </button>
        </div>
      </header>

      <div className="screen-scroll screen-padded">
        {/* Saved Sites */}
        {tab === 'sites' && (
          favSites.length === 0 ? (
            <div className="empty-card">
              <div className="empty-icon"><Heart size={22} /></div>
              <h3>No favorite sites yet</h3>
              <p>Tap the heart icon on any heritage site to save it here for quick access.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => switchTab('explore')}
              >
                Explore Heritage Sites <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <div className="saved-list">
              {favSites.map((site) => (
                <article
                  key={site.id}
                  className="saved-row-card"
                  onClick={() => navigate('place', { siteId: site.id })}
                >
                  <div className="saved-row-thumb">
                    <HeritageImage file={site.imageFile} alt={site.imageAlt} />
                  </div>
                  <div className="saved-row-info">
                    <span className="saved-row-cat">{site.category}</span>
                    <h3>{site.name}</h3>
                    <span className="saved-row-loc">
                      <MapPin size={11} /> {site.location}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="mini-icon-btn danger"
                    aria-label={`Remove ${site.name} from favorites`}
                    onClick={(e) => {
                      e.stopPropagation();
                      requestConfirm({
                        title: 'Remove Favorite?',
                        message: `Remove ${site.name} from your saved sites?`,
                        confirmLabel: 'Remove',
                        danger: false,
                        onConfirm: () => removeFavorite(site.id, site.name),
                      });
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </article>
              ))}
            </div>
          )
        )}

        {/* Saved Stories */}
        {tab === 'stories' && (
          favStories.length === 0 ? (
            <div className="empty-card">
              <div className="empty-icon"><Bookmark size={22} /></div>
              <h3>No saved stories yet</h3>
              <p>Bookmark historical essays to read them anytime inside your Saved tab.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => navigate('stories')}
              >
                Browse Stories <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <div className="saved-list">
              {favStories.map((story) => (
                <article
                  key={story.id}
                  className="saved-row-card"
                  onClick={() => navigate('stories', { storyId: story.id })}
                >
                  <div className="saved-row-thumb">
                    <HeritageImage file={story.imageFile} alt={story.imageAlt} />
                  </div>
                  <div className="saved-row-info">
                    <span className="saved-row-cat">{story.readTime}</span>
                    <h3>{story.title}</h3>
                    <span className="saved-row-loc">{story.category}</span>
                  </div>
                  <button
                    type="button"
                    className="mini-icon-btn danger"
                    aria-label={`Remove ${story.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      requestConfirm({
                        title: 'Remove Story?',
                        message: `Remove "${story.title}" from saved stories?`,
                        confirmLabel: 'Remove',
                        danger: false,
                        onConfirm: () => removeSavedStory(story.id, story.title),
                      });
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </article>
              ))}
            </div>
          )
        )}

        {/* Visit Plans */}
        {tab === 'plans' && (
          <>
            <button
              type="button"
              className="btn btn-primary btn-block btn-sm"
              style={{ marginBottom: 12 }}
              onClick={() => navigate('planner')}
            >
              <Calendar size={15} /> Open Visit Planner
            </button>

            {sortedPlans.length === 0 ? (
              <div className="empty-card">
                <div className="empty-icon"><Calendar size={22} /></div>
                <h3>No visit plans yet</h3>
                <p>Schedule your heritage visits with dates and personal reminders.</p>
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
                            <MapPin size={12} /> {site?.location}
                          </span>
                        </div>
                        <div className="plan-card-actions">
                          <button
                            type="button"
                            className="mini-icon-btn"
                            aria-label="Edit plan"
                            onClick={() => navigate('planner', { siteId: plan.siteId })}
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="mini-icon-btn danger"
                            aria-label="Delete plan"
                            onClick={() =>
                              requestConfirm({
                                title: 'Delete Visit Plan?',
                                message: `Remove your planned visit to ${site?.name || 'this site'}?`,
                                confirmLabel: 'Delete',
                                danger: true,
                                onConfirm: () => deletePlan(plan.id),
                              })
                            }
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
          </>
        )}
      </div>
    </div>
  );
}
