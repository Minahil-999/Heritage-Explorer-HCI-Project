import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import L from 'leaflet';
import { Search, Navigation, Layers, MapPin } from 'lucide-react';
import { SITES, siteImg } from '../data/sites.js';
import { CATEGORIES } from '../data/content.js';
import HeritageImage from '../components/HeritageImage.jsx';

// English-labelled, light-colored, zero-API-key basemaps verified for Pakistan.
// Note: CARTO Voyager public raster tiles now return "API KEY REQUIRED",
// so Esri World Street Map is used as the default English-labelled basemap
// to ensure all country, city, road, and place labels render cleanly in English.
const BASEMAPS = {
  street: {
    id: 'street',
    label: 'Pakistan Map View',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution:
      'Tiles &copy; <a href="https://www.esri.com/" target="_blank" rel="noreferrer">Esri</a> &mdash; Source: Esri, TomTom, Garmin, FAO, NOAA, USGS, &copy; OpenStreetMap contributors',
    maxZoom: 18,
  },
  topo: {
    id: 'topo',
    label: 'World Map View',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution:
      'Tiles &copy; <a href="https://www.esri.com/" target="_blank" rel="noreferrer">Esri</a> &mdash; Esri, HERE, Garmin, Intermap, USGS, METI/NASA, &copy; OpenStreetMap contributors',
    maxZoom: 18,
  },
};

const PAKISTAN_CENTER = [30.15, 70.35];
const PAKISTAN_ZOOM = 5.4;

function makeMarkerIcon(isActive, numberLabel) {
  const w = isActive ? 36 : 30;
  const h = isActive ? 46 : 38;
  const fill = isActive ? '#C4775A' : '#24364B';
  const stroke = isActive ? '#24364B' : '#FFFFFF';
  const numColor = '#FFFFFF';

  return L.divIcon({
    className: `he-editorial-pin ${isActive ? 'is-active' : ''}`,
    html: `<svg width="${w}" height="${h}" viewBox="0 0 32 42" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 1C7.7 1 1 7.7 1 16c0 10.7 15 24 15 24s15-13.3 15-24C31 7.7 24.3 1 16 1z" fill="${fill}" stroke="${stroke}" stroke-width="2.4"/>
      <text x="16" y="20.5" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-size="11.5" font-weight="700" fill="${numColor}">${numberLabel}</text>
    </svg>`,
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
    popupAnchor: [0, -Math.round(h * 0.88)],
    tooltipAnchor: [0, -Math.round(h * 0.78)],
  });
}

export default function InteractiveMapPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersRef = useRef({});
  const shouldOpenPopupRef = useRef(false);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [basemapId, setBasemapId] = useState('street');
  const [selectedId, setSelectedId] = useState(searchParams.get('site') || null);
  const [zoomLevel, setZoomLevel] = useState(PAKISTAN_ZOOM);

  const siteIndexMap = useMemo(() => {
    const map = {};
    SITES.forEach((s, i) => { map[s.id] = i + 1; });
    return map;
  }, []);

  const visibleSites = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SITES.filter((site) => {
      if (category !== 'all' && site.category !== category) return false;
      if (!q) return true;
      return (
        site.name.toLowerCase().includes(q) ||
        site.location.toLowerCase().includes(q) ||
        site.province.toLowerCase().includes(q) ||
        site.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: PAKISTAN_CENTER,
      zoom: PAKISTAN_ZOOM,
      zoomSnap: 0.25,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);
    L.control.scale({ position: 'bottomleft', imperial: false }).addTo(map);

    const cfg = BASEMAPS.street;
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);

    map.on('zoomend', () => setZoomLevel(map.getZoom()));

    mapRef.current = map;

    if (searchParams.get('site')) {
      shouldOpenPopupRef.current = true;
    }

    const handleResize = () => map.invalidateSize();
    window.addEventListener('resize', handleResize);
    const timer = setTimeout(() => map.invalidateSize(), 180);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersRef.current = {};
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch English basemap style smoothly
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const cfg = BASEMAPS[basemapId] || BASEMAPS.street;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    tileLayerRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);
    tileLayerRef.current.bringToBack();
  }, [basemapId]);

  // Render markers & English popups whenever filters or active site change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    Object.values(markersRef.current).forEach((m) => map.removeLayer(m));
    markersRef.current = {};

    const showPermanentLabels = zoomLevel >= 9;

    visibleSites.forEach((site) => {
      const isActive = site.id === selectedId;
      const num = siteIndexMap[site.id] || '';
      const marker = L.marker(site.coords, {
        icon: makeMarkerIcon(isActive, num),
        title: site.name,
        alt: site.name,
        zIndexOffset: isActive ? 600 : 0,
      }).addTo(map);

      // Clear English tooltip (always visible when zoomed in, hover otherwise)
      marker.bindTooltip(site.name, {
        direction: 'top',
        permanent: showPermanentLabels,
        className: `he-map-label ${isActive ? 'is-active' : ''}`,
        opacity: 0.96,
      });

      // Rich English popup with local verified photograph
      const box = document.createElement('div');
      box.className = 'he-popup';

      const img = document.createElement('img');
      img.src = siteImg(site.imageFile);
      img.alt = site.name;
      img.onerror = () => { img.style.display = 'none'; };

      const meta = document.createElement('div');
      meta.className = 'he-popup-meta';
      meta.textContent = `${site.location} · ${site.category}`;

      const h4 = document.createElement('h4');
      h4.textContent = site.name;

      const p = document.createElement('p');
      p.textContent = site.shortDescription;

      const coords = document.createElement('div');
      coords.className = 'he-popup-coords';
      coords.textContent = `${site.coords[0].toFixed(4)}° N, ${site.coords[1].toFixed(4)}° E`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary btn-sm btn-block';
      btn.textContent = 'View Details';
      btn.onclick = () => navigate(`/place/${site.id}`);

      box.appendChild(img);
      box.appendChild(meta);
      box.appendChild(h4);
      box.appendChild(p);
      box.appendChild(coords);
      box.appendChild(btn);

      marker.bindPopup(box, { maxWidth: 265, minWidth: 230 });
      marker.on('click', () => {
        shouldOpenPopupRef.current = false;
        setSelectedId(site.id);
        setSearchParams({ site: site.id }, { replace: true });
      });

      markersRef.current[site.id] = marker;
    });

    // If a selection was just triggered from the sidebar or URL param, focus and open popup
    if (shouldOpenPopupRef.current && selectedId && markersRef.current[selectedId]) {
      const targetSite = SITES.find((s) => s.id === selectedId);
      const targetMarker = markersRef.current[selectedId];
      shouldOpenPopupRef.current = false;
      if (targetSite) {
        map.flyTo(targetSite.coords, 12.5, { duration: 0.75 });
        setTimeout(() => {
          if (markersRef.current[selectedId] === targetMarker) {
            targetMarker.openPopup();
          }
        }, 420);
      }
    }
  }, [visibleSites, selectedId, zoomLevel, siteIndexMap, navigate, setSearchParams]);

  function selectSite(site) {
    shouldOpenPopupRef.current = true;
    setSelectedId(site.id);
    setSearchParams({ site: site.id }, { replace: true });

    // If user clicks already-selected item again, immediately re-focus and re-open popup
    if (selectedId === site.id && mapRef.current && markersRef.current[site.id]) {
      shouldOpenPopupRef.current = false;
      mapRef.current.flyTo(site.coords, 12.5, { duration: 0.75 });
      setTimeout(() => markersRef.current[site.id]?.openPopup(), 350);
    }
  }

  function resetView() {
    shouldOpenPopupRef.current = false;
    setSelectedId(null);
    setSearchParams({}, { replace: true });
    if (!mapRef.current) return;
    mapRef.current.closePopup();
    if (visibleSites.length > 1) {
      const bounds = L.latLngBounds(visibleSites.map((s) => s.coords));
      mapRef.current.flyToBounds(bounds, { padding: [48, 48], maxZoom: 11, duration: 0.75 });
    } else if (visibleSites.length === 1) {
      mapRef.current.flyTo(visibleSites[0].coords, 12, { duration: 0.75 });
    } else {
      mapRef.current.flyTo(PAKISTAN_CENTER, PAKISTAN_ZOOM, { duration: 0.75 });
    }
  }

  const selectedSite = SITES.find((s) => s.id === selectedId) || null;

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Heritage Sites Map</span>
          </nav>
          <h1>Heritage Sites Map</h1>
          <p>
            Explore all ten historical destinations across Pakistan on an English-labelled
            interactive map—switch easily between Pakistan Map View and World Map View.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {/* Category Filter, Basemap Switcher & Reset */}
          <div className="map-toolbar">
            <div className="chip-row" role="group" aria-label="Filter map by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip ${category === cat.id ? 'active' : ''}`}
                  aria-pressed={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="map-toolbar-actions">
              <div className="basemap-toggle" role="group" aria-label="Choose English map style">
                <Layers size={14} aria-hidden="true" />
                {Object.values(BASEMAPS).map((bm) => (
                  <button
                    key={bm.id}
                    type="button"
                    className={`basemap-btn ${basemapId === bm.id ? 'active' : ''}`}
                    aria-pressed={basemapId === bm.id}
                    onClick={() => setBasemapId(bm.id)}
                  >
                    {bm.label}
                  </button>
                ))}
              </div>

              <button type="button" className="btn btn-sm btn-outline" onClick={resetView}>
                <Navigation size={14} aria-hidden="true" /> Reset View
              </button>
            </div>
          </div>

          <div className="map-layout">
            {/* Destination List Sidebar (beside map on desktop, below map on mobile) */}
            <aside className="map-sidebar" aria-label="Heritage destinations list">
              <div className="map-sidebar-top">
                <div className="search-field">
                  <Search size={16} aria-hidden="true" />
                  <label htmlFor="map-search" className="sr-only">
                    Search place name on map
                  </label>
                  <input
                    id="map-search"
                    type="search"
                    className="form-input"
                    style={{ paddingTop: '0.52rem', paddingBottom: '0.52rem', fontSize: '0.88rem' }}
                    placeholder="Search place name..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <div className="map-sidebar-meta">
                  <span>
                    {visibleSites.length} {visibleSites.length === 1 ? 'destination' : 'destinations'} shown
                  </span>
                </div>
              </div>

              <div className="map-list" role="list">
                {visibleSites.map((site) => {
                  const num = siteIndexMap[site.id];
                  const isActive = selectedId === site.id;
                  return (
                    <button
                      key={site.id}
                      type="button"
                      role="listitem"
                      className={`map-list-btn ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => selectSite(site)}
                    >
                      <span className="map-list-num" aria-hidden="true">{num}</span>
                      <div className="map-list-thumb">
                        <HeritageImage file={site.imageFile} alt={site.name} />
                      </div>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div className="map-list-name">{site.name}</div>
                        <div className="map-list-loc">{site.location}</div>
                      </div>
                    </button>
                  );
                })}
                {visibleSites.length === 0 && (
                  <p style={{ padding: '1.25rem', fontSize: '0.88rem', color: 'var(--color-charcoal-soft)', textAlign: 'center' }}>
                    No places match your search.
                  </p>
                )}
              </div>
            </aside>

            {/* Interactive Map Canvas */}
            <div className="map-canvas-wrap">
              <div className="map-canvas">
                <div
                  ref={mapContainerRef}
                  className="leaflet-el"
                  role="application"
                  aria-label="English-labelled interactive Leaflet map of ten heritage sites in Pakistan"
                />
              </div>
              <div className="map-footer-bar">
                <span>
                  <MapPin size={14} aria-hidden="true" />{' '}
                  {selectedSite ? (
                    <>
                      Focused on <strong>{selectedSite.name}</strong> ({selectedSite.location})
                    </>
                  ) : (
                    'Select a numbered marker or destination from the list to zoom in and view details.'
                  )}
                </span>
                {selectedSite && (
                  <Link
                    to={`/place/${selectedSite.id}`}
                    className="text-link"
                    style={{ fontSize: '0.84rem' }}
                  >
                    Open {selectedSite.name} →
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
