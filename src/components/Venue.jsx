import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { EVENTS, ILLUSTRATIONS, WEDDING_INFO } from '../data/weddingData';
import { CornerFiligree, GoldDivider, MonogramCrest } from './Ornaments';

export default function Venue() {
  return (
    <section id="venue" className="section-pad venue-section">
      <div className="container">
        <motion.div
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <p className="eyebrow">Where We Celebrate</p>
          <h2 className="section-title" style={{ marginTop: '0.35rem' }}>
            Venue &amp; Directions
          </h2>
          <GoldDivider width={200} />
          <p className="section-subtitle" style={{ marginTop: '0.85rem' }}>
            All four wedding celebrations are hosted under one roof in Chandrapur.
          </p>
        </motion.div>

        <div className="venue-grid">
          {/* Venue Details Card */}
          <motion.div
            className="editorial-frame venue-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
          >
            <div style={{ position: 'absolute', top: 10, left: 10 }}>
              <CornerFiligree position="tl" size={24} />
            </div>
            <div style={{ position: 'absolute', bottom: 10, right: 10 }}>
              <CornerFiligree position="br" size={24} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.75rem' }}>
              <span
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(184, 148, 80, 0.14)',
                  border: '1px solid rgba(184, 148, 80, 0.45)',
                  color: 'var(--gold-dark)',
                }}
              >
                <MapPin size={19} />
              </span>
              <span className="eyebrow" style={{ fontSize: '0.66rem' }}>
                Chandrapur, Maharashtra
              </span>
            </div>

            <h3
              className="script-heading"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.1rem)', color: 'var(--brown)' }}
            >
              {WEDDING_INFO.venue.name}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.22rem',
                color: 'var(--brown-soft)',
                marginTop: '0.2rem',
              }}
            >
              {WEDDING_INFO.venue.addressLine}, Maharashtra, India
            </p>

            <div className="venue-schedule-mini">
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--gold-dark)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <Calendar size={13} />
                Schedule at This Venue
              </p>

              {EVENTS.map((ev) => (
                <div key={ev.id} className="venue-schedule-item">
                  <span style={{ fontWeight: 600, color: 'var(--brown)' }}>{ev.title}</span>
                  <span style={{ color: 'var(--brown-soft)', fontStyle: 'italic' }}>
                    {ev.shortDate} · {ev.timeOnly}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.9rem' }}>
              <a
                href={WEDDING_INFO.venue.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury"
              >
                <Navigation size={15} />
                Get Directions
              </a>
              <a
                href={WEDDING_INFO.venue.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                <ExternalLink size={14} />
                Open in Google Maps
              </a>
            </div>
          </motion.div>

          {/* Editorial Location Presentation */}
          <motion.div
            className="venue-map-visual"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            <img
              src={ILLUSTRATIONS.heroElephantCorner}
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '145px',
                opacity: 0.28,
                mixBlendMode: 'multiply',
                pointerEvents: 'none',
              }}
              loading="lazy"
            />
            <img
              src={ILLUSTRATIONS.heroFloralCorner}
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '130px',
                opacity: 0.28,
                mixBlendMode: 'multiply',
                pointerEvents: 'none',
              }}
              loading="lazy"
            />

            <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
              <div className="crest-halo">
                <MonogramCrest size={124} />
              </div>
              <GoldDivider width={140} />
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                  fontWeight: 600,
                  color: 'var(--brown)',
                }}
              >
                {WEDDING_INFO.venue.name}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.08rem',
                  fontStyle: 'italic',
                  color: 'var(--brown-soft)',
                  maxWidth: '28ch',
                }}
              >
                {WEDDING_INFO.venue.addressLine}, Maharashtra, India
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  color: 'var(--brown-soft)',
                  maxWidth: '34ch',
                  opacity: 0.85,
                  marginTop: '0.4rem',
                }}
              >
                Tap “Get Directions” to open turn-by-turn navigation in Google Maps using the verified venue address.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

