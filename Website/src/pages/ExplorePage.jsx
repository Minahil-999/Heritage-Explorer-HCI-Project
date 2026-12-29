import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, RotateCcw } from 'lucide-react';
import { SITES } from '../data/sites.js';
import { CATEGORIES } from '../data/content.js';
import SiteCard from '../components/SiteCard.jsx';

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [province, setProvince] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const provinces = useMemo(() => {
    const uniq = Array.from(new Set(SITES.map((s) => s.province)));
    return ['all', ...uniq];
  }, []);

  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam && CATEGORIES.some((c) => c.id === catParam)) {
      setCategory(catParam);
    }
  }, [searchParams]);

  function selectCategory(id) {
    setCategory(id);
    if (id === 'all') setSearchParams({});
    else setSearchParams({ category: id });
  }

  function resetAll() {
    setQuery('');
    setCategory('all');
    setProvince('all');
    setSortBy('featured');
    setSearchParams({});
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = SITES.filter((site) => {
      if (category !== 'all' && site.category !== category) return false;
      if (province !== 'all' && site.province !== province) return false;
      if (!q) return true;
      return (
        site.name.toLowerCase().includes(q) ||
        site.location.toLowerCase().includes(q) ||
        site.category.toLowerCase().includes(q) ||
        site.era.toLowerCase().includes(q)
      );
    });
    const out = [...list];
    if (sortBy === 'name-asc') out.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') out.sort((a, b) => b.name.localeCompare(a.name));
    if (sortBy === 'oldest') out.sort((a, b) => a.builtYear - b.builtYear);
    if (sortBy === 'newest') out.sort((a, b) => b.builtYear - a.builtYear);
    if (sortBy === 'unesco') out.sort((a, b) => Number(b.unesco) - Number(a.unesco));
    return out;
  }, [query, category, province, sortBy]);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Explore</span>
          </nav>
          <h1>Explore Heritage Sites</h1>
          <p>
            Search and filter ten significant Pakistani destinations by place name, category,
            region, or historical period.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="toolbar">
            <div className="toolbar-row">
              <div className="search-field">
                <Search size={17} aria-hidden="true" />
                <label htmlFor="explore-search" className="sr-only">Search heritage site by name</label>
                <input
                  id="explore-search"
                  type="search"
                  className="form-input"
                  placeholder="Search by historical place name, city, or era..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div>
                  <label htmlFor="location-filter" className="sr-only">Filter by region</label>
                  <select
                    id="location-filter"
                    className="form-select"
                    style={{ minWidth: 185 }}
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                  >
                    {provinces.map((p) => (
                      <option key={p} value={p}>
                        {p === 'all' ? 'All Locations' : p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="sort-filter" className="sr-only">Sort destinations</label>
                  <select
                    id="sort-filter"
                    className="form-select"
                    style={{ minWidth: 175 }}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="featured">Featured Order</option>
                    <option value="name-asc">Name (A–Z)</option>
                    <option value="name-desc">Name (Z–A)</option>
                    <option value="oldest">Oldest First</option>
                    <option value="newest">Most Recent</option>
                    <option value="unesco">UNESCO First</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="chip-row" role="group" aria-label="Filter by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip ${category === cat.id ? 'active' : ''}`}
                  aria-pressed={category === cat.id}
                  onClick={() => selectCategory(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="results-bar">
            <span>
              Showing <strong>{filtered.length}</strong> of <strong>{SITES.length}</strong>{' '}
              destinations
              {province !== 'all' ? ` in ${province}` : ''}
            </span>
            {(query || category !== 'all' || province !== 'all' || sortBy !== 'featured') && (
              <button type="button" className="btn btn-sm btn-ghost" onClick={resetAll}>
                <RotateCcw size={14} aria-hidden="true" /> Reset Filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Search size={24} aria-hidden="true" />
              </div>
              <h3>No destinations match your filters</h3>
              <p>Try clearing your search or selecting a different category or location.</p>
              <button type="button" className="btn btn-primary" onClick={resetAll}>
                Show All Destinations
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filtered.map((site) => (
                <SiteCard key={site.id} site={site} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
