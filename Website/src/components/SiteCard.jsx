import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import HeritageImage from './HeritageImage.jsx';

export default function SiteCard({ site }) {
  const { isFavorite, toggleFavorite } = useApp();
  const saved = isFavorite(site.id);

  return (
    <article className="dest-card">
      <div className="dest-card-media">
        <Link to={`/place/${site.id}`} aria-label={`View details for ${site.name}`}>
          <HeritageImage file={site.imageFile} alt={site.imageAlt} width={900} />
        </Link>

        <button
          type="button"
          className={`dest-fav-btn ${saved ? 'is-fav' : ''}`}
          aria-label={saved ? `Remove ${site.name} from favorites` : `Save ${site.name} to favorites`}
          aria-pressed={saved}
          title={saved ? 'Remove from Favorites' : 'Add to Favorites'}
          onClick={() => toggleFavorite(site.id, site.name)}
        >
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>

      <div className="dest-card-body">
        <div className="dest-card-meta">
          <span>{site.location}</span>
          {site.unesco && <span style={{ color: 'var(--color-terracotta)' }}>UNESCO</span>}
        </div>
        <h3 className="dest-card-title">
          <Link to={`/place/${site.id}`}>{site.name}</Link>
        </h3>
        <p className="dest-card-desc">{site.shortDescription}</p>

        <div className="dest-card-footer">
          <span className="tag tag-subtle">{site.category}</span>
          <Link to={`/place/${site.id}`} className="text-link">
            View Details <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
