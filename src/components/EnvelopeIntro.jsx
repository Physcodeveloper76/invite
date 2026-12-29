import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ILLUSTRATIONS, WEDDING_INFO } from '../data/weddingData';
import { MonogramCrest } from './Ornaments';

export default function EnvelopeIntro({ onOpenComplete, onStartMusic }) {
  const [stage, setStage] = useState('sealed'); // sealed -> opening -> done
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    onStartMusic?.();
    if (shouldReduceMotion) {
      setStage('done');
      onOpenComplete?.();
      return;
    }
    setStage('opening');
    window.setTimeout(() => {
      onOpenComplete?.();
    }, 1550);
  };

  const handleSkip = () => {
    onOpenComplete?.();
  };

  return (
    <motion.div
      className="envelope-overlay"
      role="dialog"
      aria-label="Open Aayushi and Asim wedding invitation"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: shouldReduceMotion ? 1 : 1.03,
        transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] },
      }}
    >
      <img
        src={ILLUSTRATIONS.heroTopVines}
        alt=""
        aria-hidden="true"
        className="envelope-floral-top"
      />
      <img
        src={ILLUSTRATIONS.heroElephantCorner}
        alt=""
        aria-hidden="true"
        className="envelope-corner-left"
      />
      <img
        src={ILLUSTRATIONS.heroFloralCorner}
        alt=""
        aria-hidden="true"
        className="envelope-corner-right"
      />

      <button type="button" className="envelope-skip" onClick={handleSkip}>
        Skip Intro
      </button>

      <div className="envelope-stage">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            fontFamily: 'var(--font-devanagari)',
            fontSize: '0.98rem',
            letterSpacing: '0.08em',
            color: 'var(--brown)',
          }}
        >
          {WEDDING_INFO.mantra}
        </motion.p>

        <motion.div
          className="envelope-box"
          onClick={handleOpen}
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          role="button"
          tabIndex={0}
          aria-label="Click to open invitation envelope"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          {/* Back shell */}
          <div className="envelope-back" />

          {/* Rising inner invitation card */}
          <motion.div
            className="envelope-letter"
            animate={
              stage === 'opening'
                ? { y: '-48%', scale: 1.04 }
                : { y: '0%', scale: 1 }
            }
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className="eyebrow"
              style={{ fontSize: '0.58rem', letterSpacing: '0.24em', marginBottom: '0.2rem' }}
            >
              You Are Invited
            </span>
            <p
              className="script-heading"
              style={{ fontSize: 'clamp(1.75rem, 5.2vw, 2.35rem)', color: 'var(--brown)' }}
            >
              {WEDDING_INFO.coupleTitle}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.88rem',
                fontStyle: 'italic',
                color: 'var(--brown-soft)',
                marginTop: '0.15rem',
              }}
            >
              {WEDDING_INFO.dateRange}
            </p>
          </motion.div>

          {/* Front envelope folds */}
          <div className="envelope-front-left" />
          <div className="envelope-front-right" />
          <div className="envelope-front-bottom" />

          {/* Top hinged flap */}
          <motion.div
            className="envelope-flap"
            animate={stage === 'opening' ? { rotateX: -178 } : { rotateX: 0 }}
            transition={{ duration: 0.72, ease: [0.4, 0, 0.2, 1] }}
            style={{ zIndex: stage === 'opening' ? 1 : 4 }}
          />

          {/* Gold AA wax seal */}
          <motion.div
            className="envelope-seal"
            animate={
              stage === 'opening'
                ? { scale: 0.75, opacity: 0 }
                : { scale: [1, 1.04, 1], opacity: 1 }
            }
            transition={
              stage === 'opening'
                ? { duration: 0.3 }
                : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <MonogramCrest size={60} light />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ textAlign: 'center' }}
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.68rem',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--gold-dark)',
              marginBottom: '0.35rem',
            }}
          >
            Wedding Invitation
          </p>
          <h1
            className="script-heading"
            style={{ fontSize: 'clamp(2.4rem, 7vw, 3.4rem)', color: 'var(--brown)' }}
          >
            {WEDDING_INFO.coupleTitle}
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.05rem',
              fontStyle: 'italic',
              color: 'var(--brown-soft)',
              marginBottom: '1.35rem',
            }}
          >
            {WEDDING_INFO.dateRange} · {WEDDING_INFO.venue.addressLine}
          </p>

          <button
            type="button"
            className="btn-luxury"
            onClick={handleOpen}
            disabled={stage === 'opening'}
          >
            {stage === 'opening' ? 'Opening...' : 'Open Invitation'}
          </button>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.68rem',
              letterSpacing: '0.12em',
              color: 'var(--brown-soft)',
              marginTop: '0.9rem',
              opacity: 0.82,
            }}
          >
            Soft instrumental music begins on open · Mute anytime
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

