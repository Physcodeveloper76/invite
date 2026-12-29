import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { ILLUSTRATIONS, WEDDING_INFO } from '../data/weddingData';
import { GoldDivider, LotusMotif, MonogramCrest } from './Ornaments';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <img
        src={ILLUSTRATIONS.pinkLotusPair}
        alt=""
        aria-hidden="true"
        className="footer-lotus-left"
        loading="lazy"
      />
      <img
        src={ILLUSTRATIONS.pinkLotusPair}
        alt=""
        aria-hidden="true"
        className="footer-lotus-right"
        loading="lazy"
      />

      <motion.div
        className="container"
        style={{ position: 'relative', zIndex: 2, maxWidth: '640px' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85 }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.1rem' }}>
          <div className="crest-halo">
            <MonogramCrest size={148} />
          </div>
        </div>

        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.4rem, 3vw, 1.95rem)',
            fontStyle: 'italic',
            color: 'var(--brown)',
            lineHeight: 1.35,
          }}
        >
          “{WEDDING_INFO.closingQuote}”
        </p>

        <div style={{ marginBlock: '1.15rem' }}>
          <GoldDivider width={190} />
        </div>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.72rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--gold-dark)',
            marginBottom: '0.45rem',
          }}
        >
          {WEDDING_INFO.signOff}
        </p>

        <h2
          className="script-heading"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 4.4rem)', color: 'var(--brown)' }}
        >
          {WEDDING_INFO.coupleTitle}
        </h2>

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            className="btn-outline-gold"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={15} />
            Back to Top
          </button>
        </div>

        <div style={{ marginTop: '2.2rem', display: 'flex', justifyContent: 'center' }}>
          <LotusMotif size={46} />
        </div>
      </motion.div>
    </footer>
  );
}

