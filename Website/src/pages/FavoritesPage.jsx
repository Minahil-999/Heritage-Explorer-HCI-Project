import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';
import { SITES } from '../data/sites.js';
import { useApp } from '../context/AppContext.jsx';
import HeritageImage from '../components/HeritageImage.jsx';

export default function FavoritesPage() {
  const { favorites, removeFavorite, requestConfirm } = useApp();
  const savedSites = SITES.filter((site) => favorites.includes(site.id));

  function handleRemove(site) {
    requestConfirm({
      title: 'Remove from Favorites?',
      message: `Remove ${site.name} from your saved destinations?`,
      confirmLabel: 'Remove',
      danger: false,
      onConfirm: () => removeFavorite(site.id, site.name),
    });
  }

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div style={{ marginBottom: '0.9rem' }}>
            <Link to="/favorites" className="btn btn-sm btn-outline">
              <ArrowLeft size={15} aria-hidden="true" /> Back
            </Link>
          </div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span>{' '}
            <Link to="/favorites">Favorites</Link> <span>/</span>{' '}
            <span>All Saved Destinations</span>
          </nav>
          <h1>All Saved Destinations</h1>
          <p>Complete list of your favourite heritage sites saved locally in your browser.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {savedSites.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Heart size={24} aria-hidden="true" />
              </div>
              <h3>No saved destinations yet</h3>
              <p>
                Browse heritage places and click the heart icon on any destination card or detail
                page to save it here.
              </p>
              <Link to="/explore" className="btn btn-primary">
                Explore Heritage <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="grid-3">
              {savedSites.map((site) => (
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
                        onClick={() => handleRemove(site)}
                      >
                        <Trash2 size={14} aria-hidden="true" /> Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
