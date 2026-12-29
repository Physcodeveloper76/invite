import React from 'react';
import { motion } from 'framer-motion';
import { ILLUSTRATIONS, WEDDING_INFO } from '../data/weddingData';
import { GoldDivider } from './Ornaments';

export default function Blessings() {
  return (
    <section id="blessings" className="section-pad blessings-section">
      <div className="container">
        <div className="blessings-grid">
          <motion.div
            className="blessings-art"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9 }}
          >
            <img
              src={ILLUSTRATIONS.shivaParvatiHands}
              alt="Pencil-sketch illustration representing the divine blessings of Lord Shiva and Maa Parvati"
              className="blessings-hands"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            style={{ textAlign: 'center' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12 }}
          >
            <p className="eyebrow" style={{ marginBottom: '1rem' }}>
              Family Invitation
            </p>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)',
                fontStyle: 'italic',
                color: 'var(--brown)',
                lineHeight: 1.45,
              }}
            >
              {WEDDING_INFO.blessingLead}
              <br />
              <strong style={{ fontWeight: 600 }}>{WEDDING_INFO.blessingDeities}</strong>
            </p>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.08rem, 2.1vw, 1.28rem)',
                color: 'var(--brown-soft)',
                margin: '1rem auto 0.65rem',
                maxWidth: '34ch',
              }}
            >
              {WEDDING_INFO.blessingFamilies}
            </p>
            <h2
              className="script-heading"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 4.1rem)', marginBlock: '0.35rem 0.9rem' }}
            >
              {WEDDING_INFO.coupleTitle}
            </h2>
            <GoldDivider width={190} />
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--brown)',
                marginTop: '1rem',
              }}
            >
              {WEDDING_INFO.dateRange}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.12rem',
                fontStyle: 'italic',
                color: 'var(--brown-soft)',
                marginTop: '0.25rem',
              }}
            >
              {WEDDING_INFO.venue.name}, {WEDDING_INFO.venue.addressLine}
            </p>

            <div className="blessings-couple-wrap">
              <img
                src={ILLUSTRATIONS.blessingCouple}
                alt="Illustrated bride and groom in traditional attire"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

