import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt } from 'lucide-react';
import { ILLUSTRATIONS } from '../data/weddingData';
import { DecoFanBackground, GoldDivider, LotusMotif } from './Ornaments';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function EventSection({ event, index }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const archParallaxY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const isSangeet = event.theme === 'sangeet';
  const isHaldi = event.theme === 'haldi';
  const isWedding = event.theme === 'wedding';
  const isEngagement = event.theme === 'engagement';
  const isReversed = index % 2 === 1;

  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${(i * 17.3 + 4) % 94}%`,
        top: `${(i * 13.7 + 6) % 86}%`,
        size: 1.8 + (i % 3) * 1.5,
        delay: `${(i * 0.4) % 4.5}s`,
        duration: `${2.2 + (i % 4) * 0.8}s`,
      })),
    [],
  );

  const eventPetals = useMemo(() => {
    const count = isSangeet ? 0 : 8;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${7 + ((i * 12.1) % 86)}%`,
      delay: `${(i * 1.4) % 8}s`,
      duration: `${11 + (i % 4) * 2.4}s`,
      size: 7 + (i % 3) * 3,
      cls: isHaldi
        ? i % 2 === 0
          ? 'petal--marigold'
          : 'petal--alt'
        : isWedding
          ? i % 2 === 0
            ? 'petal--ivory'
            : 'petal--lotus'
          : i % 2 === 0
            ? ''
            : 'petal--ivory',
    }));
  }, [isHaldi, isWedding, isSangeet]);

  const showSwatches = isHaldi || isSangeet;

  return (
    <section
      ref={sectionRef}
      id={event.id}
      className={`event-section event-section--${event.theme}`}
      aria-labelledby={`heading-${event.id}`}
    >
      {/* Subtle themed drifting petals */}
      {eventPetals.length > 0 && (
        <div className="petals-layer" aria-hidden="true">
          {eventPetals.map((p) => (
            <span
              key={p.id}
              className={`petal ${p.cls}`}
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size * 1.3}px`,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>
      )}

      {/* Theme-specific atmospheric accents */}
      {isEngagement && (
        <img
          src={ILLUSTRATIONS.engagementPampas}
          alt=""
          aria-hidden="true"
          className="engagement-pampas-accent"
          loading="lazy"
        />
      )}

      {isHaldi && (
        <div className="haldi-top-border" aria-hidden="true">
          <img
            src={ILLUSTRATIONS.marigoldToran}
            alt=""
            className="haldi-toran-strip"
            loading="lazy"
          />
        </div>
      )}

      {isSangeet && (
        <>
          <div className="stars-layer" aria-hidden="true">
            {stars.map((s) => (
              <span
                key={s.id}
                className="star-dot"
                style={{
                  left: s.left,
                  top: s.top,
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  animationDelay: s.delay,
                  animationDuration: s.duration,
                }}
              />
            ))}
            <span className="shooting-star" />
            <span
              className="shooting-star"
              style={{ top: '36%', left: '34%', animationDelay: '4.5s', animationDuration: '11s' }}
            />
          </div>
          <img
            src={ILLUSTRATIONS.sangeetChandeliers}
            alt=""
            aria-hidden="true"
            className="sangeet-chandeliers-banner"
            loading="lazy"
          />
          <DecoFanBackground className="sangeet-deco-bg" />
        </>
      )}

      {isWedding && (
        <div className="wedding-top-garland" aria-hidden="true">
          <img
            src={ILLUSTRATIONS.weddingLeftBanana}
            alt=""
            className="wedding-leaf-left"
            loading="lazy"
          />
          <div className="wedding-center-crest wedding-crest-float">
            <LotusMotif size={46} />
            <span className="wedding-crest-text">शुभ विवाह</span>
            <GoldDivider width={110} />
          </div>
          <img
            src={ILLUSTRATIONS.weddingBananaDiya}
            alt=""
            className="wedding-leaf-right"
            loading="lazy"
          />
        </div>
      )}

      <div className="container">
        <div className={`event-grid ${isReversed ? 'event-grid--reverse' : ''}`}>
          {/* Staggered Textual Event Details */}
          <div className="event-info">
            <motion.span className="event-number" {...fadeUp(0)}>
              Event {event.number} · {event.themeLabel}
            </motion.span>
            <motion.h2 id={`heading-${event.id}`} className="event-title" {...fadeUp(0.08)}>
              {event.title}
            </motion.h2>

            <motion.p className="event-quote" {...fadeUp(0.16)}>
              {event.quote}
            </motion.p>

            <motion.div className="event-meta-list" {...fadeUp(0.22)}>
              <div className="event-meta-item">
                <Calendar size={18} className="event-meta-icon" />
                <span>
                  <strong>{event.date}</strong>
                </span>
              </div>
              <div className="event-meta-item">
                <Clock size={18} className="event-meta-icon" />
                <span>{event.dayAndTime}</span>
              </div>
              <div className="event-meta-item">
                <MapPin size={18} className="event-meta-icon" />
                <span>{event.location}</span>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp(0.28)}
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.85rem' }}
            >
              <span className="event-dress-pill">
                <Shirt size={14} />
                Dress Code: {event.dressCode}
              </span>
              {isWedding && (
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '1rem',
                    color: 'var(--brown-soft)',
                  }}
                >
                  {event.dressCodeNote}
                </span>
              )}
            </motion.div>

            {showSwatches && (
              <motion.div {...fadeUp(0.34)} style={{ marginTop: '1.25rem' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: isSangeet ? 'var(--champagne)' : 'var(--brown-soft)',
                  }}
                >
                  Suggested Palette
                </p>
                <div className="event-swatch-strip">
                  {event.palette.map((sw, i) => (
                    <motion.div
                      key={sw.name}
                      className="event-swatch-item"
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: 0.36 + i * 0.05 }}
                    >
                      <span
                        className="event-swatch-dot"
                        style={{ background: sw.finish || sw.hex }}
                        title={`${sw.name} (${sw.hex})`}
                      />
                      <span className="event-swatch-name">{sw.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div
              {...fadeUp(0.4)}
              style={{ marginTop: '1.85rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}
            >
              <a
                href="#dress-code"
                className={isSangeet ? 'btn-outline-light' : 'btn-outline-gold'}
              >
                Explore Palette
              </a>
              <a href="#venue" className={isSangeet ? 'btn-gold' : 'btn-luxury'}>
                Venue &amp; Directions
              </a>
            </motion.div>

            {isWedding && (
              <motion.div {...fadeUp(0.46)} style={{ marginTop: '1.4rem', opacity: 0.9 }}>
                <LotusMotif size={44} />
              </motion.div>
            )}
          </div>

          {/* Scroll-Parallax Arched Editorial Illustration */}
          <motion.div
            className="event-visual"
            style={{ y: archParallaxY }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={`event-art-arch event-art-arch--${event.theme}`}>
              <img
                src={event.illustration}
                alt={`${event.title} editorial illustration from the wedding invitation`}
                className={`event-art-img ${isEngagement || isWedding ? 'event-art-img--tall' : ''}`}
                loading="lazy"
              />
            </div>

            <div style={{ marginTop: '1.15rem', textAlign: 'center' }}>
              <GoldDivider width={140} light={isSangeet} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
