import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Calendar, MapPin, Sparkles } from 'lucide-react';
import { EVENTS, ILLUSTRATIONS, WEDDING_INFO } from '../data/weddingData';
import { CornerFiligree, GoldDivider, LotusMotif } from './Ornaments';

export default function EventTimeline() {
  const [activeId, setActiveId] = useState(EVENTS[0].id);
  const activeEvent = EVENTS.find((e) => e.id === activeId) || EVENTS[0];

  const handleJump = (eventId) => {
    const el = document.getElementById(eventId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="timeline" className="section-pad timeline-section">
      {/* Marigold & Mango-Leaf Toran inspired by Page 7 */}
      <img
        src={ILLUSTRATIONS.marigoldToran}
        alt=""
        aria-hidden="true"
        className="toran-banner"
        loading="lazy"
      />

      <div className="container">
        <div className="editorial-frame timeline-card">
          <div style={{ position: 'absolute', top: 12, left: 12 }}>
            <CornerFiligree position="tl" />
          </div>
          <div style={{ position: 'absolute', top: 12, right: 12 }}>
            <CornerFiligree position="tr" />
          </div>
          <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
            <CornerFiligree position="bl" />
          </div>
          <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
            <CornerFiligree position="br" />
          </div>

          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <p className="eyebrow">The Celebrations</p>
            <h2 className="section-title" style={{ marginTop: '0.3rem' }}>
              At a Glance
            </h2>
            <GoldDivider width={200} />
            <p className="section-subtitle" style={{ marginTop: '0.75rem' }}>
              Select any celebration to preview its mood, timing and dress code, or jump straight to its story.
            </p>
          </div>

          <div role="tablist" aria-label="Wedding celebration timeline">
            {EVENTS.map((ev) => {
              const isActive = ev.id === activeId;
              const showSwatches = ev.id === 'haldi' || ev.id === 'sangeet';
              return (
                <button
                  key={ev.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`timeline-row ${isActive ? 'timeline-row--active' : ''}`}
                  onClick={() => setActiveId(ev.id)}
                >
                  <div>
                    <p className="timeline-date">{ev.shortDate}</p>
                    <p className="timeline-time">{ev.timeOnly}</p>
                  </div>

                  <div>
                    <p className="timeline-event-title">{ev.title}</p>
                    <p className="timeline-dress">{ev.dressCode}</p>
                    {showSwatches && (
                      <div className="timeline-swatches" aria-hidden="true">
                        {ev.palette.map((sw) => (
                          <span
                            key={sw.name}
                            className="mini-swatch"
                            style={{ background: sw.finish || sw.hex }}
                            title={sw.name}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: isActive ? 'var(--gold-dark)' : 'var(--brown-soft)',
                    }}
                  >
                    <span>{isActive ? 'Selected' : 'Preview'}</span>
                    <ArrowDownRight size={14} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Event Interactive Preview Drawer */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEvent.id}
              className="timeline-preview-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
            >
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-dark)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <Sparkles size={13} />
                  Theme: {activeEvent.themeLabel}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.1rem',
                    color: 'var(--brown)',
                    marginTop: '0.35rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '0.9rem',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Calendar size={14} style={{ color: 'var(--gold)' }} />
                    {activeEvent.date} · {activeEvent.dayAndTime}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MapPin size={14} style={{ color: 'var(--gold)' }} />
                    {WEDDING_INFO.venue.name}
                  </span>
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1rem',
                    fontStyle: 'italic',
                    color: 'var(--brown-soft)',
                    marginTop: '0.3rem',
                  }}
                >
                  Dress code: {activeEvent.dressCode} — {activeEvent.dressCodeNote}
                </p>
              </div>

              <button
                type="button"
                className="btn-luxury"
                onClick={() => handleJump(activeEvent.id)}
                style={{ flexShrink: 0 }}
              >
                View {activeEvent.title}
              </button>
            </motion.div>
          </AnimatePresence>

          <div
            style={{
              textAlign: 'center',
              marginTop: '2.2rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.7rem',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.7rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--brown-soft)',
              }}
            >
              All celebrations at {WEDDING_INFO.venue.name}, {WEDDING_INFO.venue.addressLine}
            </p>
            <LotusMotif size={52} />
          </div>
        </div>
      </div>
    </section>
  );
}

