import React, { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ILLUSTRATIONS, WEDDING_INFO } from '../data/weddingData';
import { GoldDivider, MonogramCrest } from './Ornaments';

export default function Hero() {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 600], [0, 75]);
  const vinesY = useTransform(scrollY, [0, 500], [0, -28]);

  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 7.2) % 88)}%`,
        delay: `${(i * 1.15) % 9}s`,
        duration: `${11 + (i % 6) * 2.1}s`,
        size: 8 + (i % 4) * 3,
        variant: i % 3 === 0 ? 'petal--alt' : i % 3 === 1 ? '' : 'petal--ivory',
      })),
    [],
  );

  return (
    <section id="top" className="hero-section">
      {/* Subtle floating flower petals */}
      <div className="petals-layer" aria-hidden="true">
        {petals.map((p) => (
          <span
            key={p.id}
            className={`petal ${p.variant}`}
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 1.32}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Top cascading botanical vines from invitation cover */}
      <motion.img
        src={ILLUSTRATIONS.heroTopVines}
        alt=""
        aria-hidden="true"
        className="hero-top-vines"
        style={{ y: vinesY }}
      />

      {/* Bottom brass elephant & floral corners */}
      <img
        src={ILLUSTRATIONS.heroElephantCorner}
        alt=""
        aria-hidden="true"
        className="hero-corner-left"
      />
      <img
        src={ILLUSTRATIONS.heroFloralCorner}
        alt=""
        aria-hidden="true"
        className="hero-corner-right"
      />

      {/* Main editorial centerpiece */}
      <motion.div className="hero-content" style={{ y: yParallax }}>
        <motion.p
          className="hero-mantra"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          {WEDDING_INFO.mantra}
        </motion.p>

        <motion.div
          className="crest-halo"
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: '0.75rem' }}
        >
          <MonogramCrest size={172} />
        </motion.div>

        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          {WEDDING_INFO.bride.firstName}
        </motion.h1>
        <motion.p
          className="hero-fullname"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          {WEDDING_INFO.bride.fullName}
        </motion.p>

        <motion.span
          className="hero-ampersand"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          aria-hidden="true"
        >
          &amp;
        </motion.span>

        <motion.p
          className="hero-name"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.48 }}
        >
          {WEDDING_INFO.groom.firstName}
        </motion.p>
        <motion.p
          className="hero-fullname"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {WEDDING_INFO.groom.fullName}
        </motion.p>

        <motion.p
          className="hero-getting-married"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72 }}
        >
          {WEDDING_INFO.headline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          style={{ marginBlock: '0.8rem' }}
        >
          <GoldDivider width={210} />
        </motion.div>

        <motion.p
          className="hero-date"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.86 }}
        >
          {WEDDING_INFO.dateRange}
        </motion.p>

        <motion.p
          className="hero-venue"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.96 }}
        >
          {WEDDING_INFO.venue.name}, {WEDDING_INFO.venue.addressLine}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.08 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', justifyContent: 'center', marginTop: '1.8rem' }}
        >
          <a href="#engagement" className="btn-luxury">
            Explore Celebrations
          </a>
          <a href="#venue" className="btn-outline-gold">
            Venue &amp; Directions
          </a>
        </motion.div>
      </motion.div>

      <a href="#blessings" className="hero-scroll-indicator" aria-label="Scroll to blessings">
        <span>Scroll</span>
        <ChevronDown size={17} className="scroll-chevron" />
      </a>
    </section>
  );
}

