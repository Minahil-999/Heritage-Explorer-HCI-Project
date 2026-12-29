import React, { useEffect, useRef, useState, useMemo } from 'react';
import L from 'leaflet';
import { ChevronLeft, RotateCcw, Layers, MapPin, ArrowRight, X, Calendar } from 'lucide-react';
import { SITES } from '../data/sites.js';
import { CATEGORIES } from '../data/content.js';
import HeritageImage from '../components/HeritageImage.jsx';
import { useNav } from '../context/NavigationContext.jsx';

const BASEMAPS = {
  street: {
    label: 'Pakistan',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri, OpenStreetMap contributors',
    maxZoom: 18,
  },
  topo: {
    label: 'World',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri, USGS, OpenStreetMap contributors',
    maxZoom: 18,
  },
};

const PAKISTAN_CENTER = [30.1, 70.3];
const PAKISTAN_ZOOM = 5.1;

function makePin(isActive, num) {
  const w = isActive ? 34 : 28;
  const h = isActive ? 44 : 36;
  const fill = isActive ? '#C4775A' : '#24364B';
  const stroke = isActive ? '#24364B' : '#FFFFFF';
  return L.divIcon({
    className: `he-mobile-pin ${isActive ? 'is-active' : ''}`,
    html: `<svg width="${w}" height="${h}" viewBox="0 0 32 42" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 1C7.7 1 1 7.7 1 16c0 10.7 15 24 15 24s15-13.3 15-24C31 7.7 24.3 1 16 1z" fill="${fill}" stroke="${stroke}" stroke-width="2.4"/>
      <text x="16" y="20.5" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF">${num}</text>
    </svg>`,
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
  });
}

export default function MapScreen() {
  const { current, navigate, goBack } = useNav();
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const tileRef = useRef(null);
  const markersRef = useRef({});

  const [category, setCategory] = useState('all');
  const [basemap, setBasemap] = useState('street');
  const [selectedId, setSelectedId] = useState(current.params?.siteId || null);

  useEffect(() => {
    if (current.params?.siteId) {
      setSelectedId(current.params.siteId);
    }
  }, [current.params?.siteId]);

  const visibleSites = useMemo(() => {
    if (category === 'all') return SITES;
    return SITES.filter((s) => s.category === category);
  }, [category]);

  const indexMap = useMemo(() => {
    const m = {};
    SITES.forEach((s, i) => { m[s.id] = i + 1; });
    return m;
  }, []);

  // Init Leaflet once
  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;

    const map = L.map(mapElRef.current, {
      center: PAKISTAN_CENTER,
      zoom: PAKISTAN_ZOOM,
      zoomSnap: 0.25,
      zoomControl: false,
      attributionControl: false,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);
    L.control.attribution({ position: 'bottomright', prefix: false }).addTo(map);

    const cfg = BASEMAPS.street;
    tileRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);

    mapRef.current = map;
    const t = window.setTimeout(() => map.invalidateSize(), 200);

    return () => {
      window.clearTimeout(t);
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Switch basemap
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileRef.current) map.removeLayer(tileRef.current);
    const cfg = BASEMAPS[basemap] || BASEMAPS.street;
    tileRef.current = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);
    tileRef.current.bringToBack();
  }, [basemap]);

  // Render markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    Object.values(markersRef.current).forEach((m) => map.removeLayer(m));
    markersRef.current = {};

    visibleSites.forEach((site) => {
      const isActive = site.id === selectedId;
      const marker = L.marker(site.coords, {
        icon: makePin(isActive, indexMap[site.id]),
        title: site.name,
        zIndexOffset: isActive ? 500 : 0,
      }).addTo(map);

      marker.on('click', () => {
        setSelectedId(site.id);
        map.flyTo(site.coords, Math.max(map.getZoom(), 9.5), { duration: 0.65 });
      });

      markersRef.current[site.id] = marker;
    });
  }, [visibleSites, selectedId, indexMap]);

  // Focus selected site when coming from place details
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedId) return;
    const site = SITES.find((s) => s.id === selectedId);
    if (site) {
      map.flyTo(site.coords, 11, { duration: 0.7 });
    }
  }, [selectedId]);

  function resetView() {
    setSelectedId(null);
    const map = mapRef.current;
    if (!map) return;
    map.flyTo(PAKISTAN_CENTER, PAKISTAN_ZOOM, { duration: 0.65 });
  }

  const selectedSite = SITES.find((s) => s.id === selectedId) || null;

  return (
    <div className="screen map-screen">
      <header className="map-topbar">
        <div className="map-topbar-row">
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
              <h1 className="map-title">Interactive Map</h1>
              <p className="map-sub">{visibleSites.length} sites pinned across Pakistan</p>
            </div>
          </div>
          <div className="map-topbar-actions">
            <button
              type="button"
              className="map-pill-btn"
              aria-label={`Switch map view (currently ${BASEMAPS[basemap].label})`}
              title={`Switch between Pakistan and World map views`}
              onClick={() => setBasemap((b) => (b === 'street' ? 'topo' : 'street'))}
            >
              <Layers size={14} aria-hidden="true" />
              <span>{BASEMAPS[basemap].label}</span>
            </button>
          </div>
        </div>

        <div className="hscroll-row map-chips" role="group" aria-label="Filter map sites">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-chip ${category === cat.id ? 'is-active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </header>

      <div className="map-body">
        <div ref={mapElRef} className="mobile-leaflet-map" aria-label="Interactive map of Pakistan heritage sites" />

        {/* Clear Reset Map Floating Control */}
        <button
          type="button"
          className="map-reset-btn"
          aria-label="Reset Map to default Pakistan view"
          title="Reset map to original Pakistan view and zoom"
          onClick={resetView}
        >
          <RotateCcw size={14} strokeWidth={2.3} aria-hidden="true" />
          <span>Reset Map</span>
        </button>

        {/* Horizontal site selector pills when no card is selected */}
        {!selectedSite && (
          <div className="map-quick-strip">
            <div className="hscroll-row">
              {visibleSites.map((site) => (
                <button
                  key={site.id}
                  type="button"
                  className="map-site-pill"
                  onClick={() => setSelectedId(site.id)}
                >
                  <span className="map-pill-num">{indexMap[site.id]}</span>
                  <span>{site.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Selected Destination Floating Bottom Card */}
        {selectedSite && (
          <article className="map-preview-card">
            <button
              type="button"
              className="map-preview-close"
              aria-label="Close destination preview"
              onClick={() => setSelectedId(null)}
            >
              <X size={15} />
            </button>
            <div className="map-preview-row">
              <div className="map-preview-thumb">
                <HeritageImage file={selectedSite.imageFile} alt={selectedSite.imageAlt} />
              </div>
              <div className="map-preview-info">
                <span className="map-preview-cat">{selectedSite.category}</span>
                <h3>{selectedSite.name}</h3>
                <p className="map-preview-loc">
                  <MapPin size={12} aria-hidden="true" /> {selectedSite.location}
                </p>
                <span className="map-preview-coords">
                  {selectedSite.coords[0].toFixed(3)}°N, {selectedSite.coords[1].toFixed(3)}°E
                </span>
              </div>
            </div>
            <div className="map-preview-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                onClick={() => navigate('place', { siteId: selectedSite.id })}
              >
                View Details <ArrowRight size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => navigate('planner', { siteId: selectedSite.id })}
              >
                <Calendar size={14} aria-hidden="true" /> Plan
              </button>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
