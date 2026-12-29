import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Layers, ShieldCheck, ExternalLink, ArrowRight } from 'lucide-react';
import { HCI_PRINCIPLES } from '../data/content.js';
import { SITES } from '../data/sites.js';

export default function AboutPage() {
  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>About Us</span>
          </nav>
          <h1>About Heritage Explorer</h1>
          <p>
            A university-level Human-Computer Interaction (HCI) project making Pakistan’s cultural
            heritage accessible, interactive, authentic, and enjoyable to explore.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="card card-padded" style={{ marginBottom: '2rem', padding: '2rem' }}>
            <span className="eyebrow">Mission &amp; Academic Context</span>
            <h2>Connecting Learners With Authentic History</h2>
            <p>
              <strong>Heritage Explorer – Interactive Museum and Heritage Site Guide</strong>{' '}
              demonstrates how thoughtful UI/UX design transforms historical discovery from passive
              reading into an interactive digital museum experience. Built with{' '}
              <strong>React, Vite, React Router, Leaflet.js, OpenStreetMap, Lucide Icons,</strong>{' '}
              and <strong>LocalStorage</strong>, every flow works seamlessly client-side without
              requiring paid API keys or external backend hosting.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.25rem' }}>
              <Link to="/explore" className="btn btn-primary">
                Explore All 10 Sites <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/virtual-tour" className="btn btn-outline">
                Visit Virtual Museum Tour
              </Link>
            </div>
          </div>

          <div className="section-header-center" style={{ marginTop: '2.5rem' }}>
            <span className="eyebrow">
              <Layers size={14} aria-hidden="true" /> Usability Engineering
            </span>
            <h2>HCI Principles Applied Throughout</h2>
            <p className="section-subtitle">
              Designed in alignment with classic usability heuristics to support effortless
              navigation, user control, accessibility, and feedback.
            </p>
          </div>

          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            {HCI_PRINCIPLES.map((p) => (
              <div key={p.title} className="feature-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.6rem' }}>
                  <CheckCircle2 size={20} color="#2a6049" aria-hidden="true" />
                  <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{p.title}</h3>
                </div>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--color-brown-muted)' }}>
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          <div className="card card-padded">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.45rem' }}>
              <ShieldCheck size={22} color="#243B35" aria-hidden="true" /> Photography Attribution &amp; Transparency
            </h2>
            <p style={{ fontSize: '0.94rem', color: 'var(--color-brown-muted)' }}>
              Zero AI-generated monuments or fictional artifacts are used anywhere in this platform.
              All location photographs and museum images are verified real photographs stored
              locally and sourced from Unsplash, Pexels, Harappa.com, and Pakistan’s Department of
              Archaeology &amp; Museums (DOAM).
            </p>
            <div className="grid-2" style={{ gap: '0.65rem', marginTop: '1rem' }}>
              {SITES.map((s) => (
                <a
                  key={s.id}
                  href={s.sourceUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.65rem 0.9rem',
                    borderRadius: 6,
                    background: 'var(--color-ivory)',
                    border: '1px solid var(--color-border)',
                    fontSize: '0.88rem',
                  }}
                >
                  <span>
                    <strong>{s.name}</strong> — {s.sourceLabel || s.location}
                  </span>
                  <ExternalLink size={14} color="#243B35" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
