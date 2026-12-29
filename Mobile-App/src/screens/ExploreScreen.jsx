import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, Search, X, Heart, MapPin, Award, RotateCcw, SlidersHorizontal } from 'lucide-react';
import HeritageImage from '../components/HeritageImage.jsx';
import CustomSelect from '../components/CustomSelect.jsx';
import { SITES } from '../data/sites.js';
import { CATEGORIES } from '../data/content.js';
import { useApp } from '../context/AppContext.jsx';
import { useNav } from '../context/NavigationContext.jsx';

export default function ExploreScreen() {
  const { current, navigate, goBack } = useNav();
  const { isFavorite, toggleFavorite } = useApp();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(current.params?.category || 'all');
  const [province, setProvince] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (current.params?.category) {
      setCategory(current.params.category);
    }
  }, [current.params?.category]);

  const provinces = useMemo(
    () => ['all', ...Array.from(new Set(SITES.map((s) => s.province)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = SITES.filter((site) => {
      if (category !== 'all' && site.category !== category) return false;
      if (province !== 'all' && site.province !== province) return false;
      if (!q) return true;
      return (
        site.name.toLowerCase().includes(q) ||
        (site.localName || '').toLowerCase().includes(q) ||
        site.location.toLowerCase().includes(q) ||
        site.province.toLowerCase().includes(q) ||
        site.category.toLowerCase().includes(q) ||
        site.era.toLowerCase().includes(q)
      );
    });
    const list = [...out];
    if (sortBy === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'oldest') list.sort((a, b) => a.builtYear - b.builtYear);
    if (sortBy === 'newest') list.sort((a, b) => b.builtYear - a.builtYear);
    if (sortBy === 'unesco') list.sort((a, b) => Number(b.unesco) - Number(a.unesco));
    return list;
  }, [query, category, province, sortBy]);

  const hasActiveFilters =
    Boolean(query) || category !== 'all' || province !== 'all' || sortBy !== 'featured';

  function resetAll() {
    setQuery('');
    setCategory('all');
    setProvince('all');
    setSortBy('featured');
  }

  return (
    <div className="screen">
      <header className="explore-header">
        <div className="explore-header-top">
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
              <h1 className="explore-title">Explore Heritage Sites</h1>
              <p className="explore-sub">Discover {SITES.length} curated sites across Pakistan</p>
            </div>
          </div>
          <button
            type="button"
            className={`filter-toggle-btn ${showFilters || province !== 'all' || sortBy !== 'featured' ? 'is-active' : ''}`}
            aria-label="Toggle location and sort filters"
            aria-expanded={showFilters}
            onClick={() => setShowFilters((v) => !v)}
          >
            <SlidersHorizontal size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Search Input */}
        <div className="explore-search-box">
          <Search size={17} className="explore-search-icon" aria-hidden="true" />
          <input
            type="search"
            placeholder="Search by name, city, or era..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search heritage sites"
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              aria-label="Clear search"
              onClick={() => setQuery('')}
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="hscroll-row explore-chips" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-chip ${category === cat.id ? 'is-active' : ''}`}
              aria-pressed={category === cat.id}
              onClick={() => setCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Expandable Location & Sort Row */}
        {showFilters && (
          <div className="explore-extra-filters">
            <div className="extra-filter-col">
              <label htmlFor="exp-province">Location</label>
              <CustomSelect
                id="exp-province"
                variant="compact"
                ariaLabel="Filter by location"
                value={province}
                onChange={setProvince}
                options={provinces.map((p) => ({
                  value: p,
                  label: p === 'all' ? 'All Provinces' : p,
                }))}
              />
            </div>
            <div className="extra-filter-col">
              <label htmlFor="exp-sort">Sort By</label>
              <CustomSelect
                id="exp-sort"
                variant="compact"
                ariaLabel="Sort destinations"
                value={sortBy}
                onChange={setSortBy}
                options={[
                  { value: 'featured', label: 'Featured' },
                  { value: 'name-asc', label: 'Name (A–Z)' },
                  { value: 'oldest', label: 'Oldest First' },
                  { value: 'newest', label: 'Most Recent' },
                  { value: 'unesco', label: 'UNESCO First' },
                ]}
              />
            </div>
          </div>
        )}
      </header>

      <div className="screen-scroll screen-padded">
        <div className="results-summary-bar">
          <span>
            Showing <strong>{filtered.length}</strong> of {SITES.length} sites
          </span>
          {hasActiveFilters && (
            <button type="button" className="reset-link-btn" onClick={resetAll}>
              <RotateCcw size={13} aria-hidden="true" /> Reset
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-card">
            <div className="empty-icon">
              <Search size={24} aria-hidden="true" />
            </div>
            <h3>No sites found</h3>
            <p>Try a different keyword, category, or province.</p>
            <button type="button" className="btn btn-primary btn-sm" onClick={resetAll}>
              Show All Sites
            </button>
          </div>
        ) : (
          <div className="site-card-list">
            {filtered.map((site) => {
              const fav = isFavorite(site.id);
              return (
                <article
                  key={site.id}
                  className="site-card"
                  onClick={() => navigate('place', { siteId: site.id })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && navigate('place', { siteId: site.id })}
                >
                  <div className="site-card-media">
                    <HeritageImage file={site.imageFile} alt={site.imageAlt} />
                    {site.unesco && (
                      <span className="unesco-pill card-badge-left">
                        <Award size={11} aria-hidden="true" /> UNESCO
                      </span>
                    )}
                    <button
                      type="button"
                      className={`fav-circle-btn card-badge-right ${fav ? 'is-fav' : ''}`}
                      aria-label={fav ? `Remove ${site.name} from favorites` : `Save ${site.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(site.id, site.name);
                      }}
                    >
                      <Heart size={16} fill={fav ? 'currentColor' : 'none'} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="site-card-body">
                    <div className="site-card-meta">
                      <span>{site.category}</span>
                      <span>&bull;</span>
                      <span className="site-loc-inline">
                        <MapPin size={12} aria-hidden="true" /> {site.location}
                      </span>
                    </div>
                    <h2 className="site-card-title">{site.name}</h2>
                    <p className="site-card-desc">{site.shortDescription}</p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
