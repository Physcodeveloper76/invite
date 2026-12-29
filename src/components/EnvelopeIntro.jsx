import React, { useEffect, useRef, useState } from 'react';
import { ILLUSTRATIONS, WEDDING_INFO } from '../data/weddingData';
import { MonogramCrest } from './Ornaments';

/**
 * Pure CSS 3D-driven envelope opening sequence so clicking "Open Invitation"
 * ALWAYS animates smoothly (never skipped by OS reduced-motion or transform overrides).
 * Stages: sealed -> opening (seal breaks, flap hinges, letter rises) -> fading -> done
 */
export default function EnvelopeIntro({ onOpenComplete, onStartMusic }) {
  const [stage, setStage] = useState('sealed');
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    onStartMusic?.();
    setStage('opening');

    // Let wax seal break -> 3D flap open -> letter glide out & pause gently
    timersRef.current.push(
      window.setTimeout(() => setStage('fading'), 1950),
      window.setTimeout(() => onOpenComplete?.(), 2650),
    );
  };

  const handleSkip = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    onOpenComplete?.();
  };

  const isOpening = stage === 'opening' || stage === 'fading';

  return (
    <div
      className={`envelope-overlay ${stage === 'fading' ? 'envelope-overlay--fading' : ''}`}
      role="dialog"
      aria-label="Open Aayushi and Asim wedding invitation"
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
        <p
          style={{
            fontFamily: 'var(--font-devanagari)',
            fontSize: '0.98rem',
            letterSpacing: '0.08em',
            color: 'var(--brown)',
          }}
        >
          {WEDDING_INFO.mantra}
        </p>

        <div
          className={`envelope-box ${isOpening ? 'envelope-box--open' : ''}`}
          onClick={handleOpen}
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
          <div className={`envelope-letter ${isOpening ? 'envelope-letter--rise' : ''}`}>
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
          </div>

          {/* Front envelope folds */}
          <div className="envelope-front-left" />
          <div className="envelope-front-right" />
          <div className="envelope-front-bottom" />

          {/* Top hinged 3D flap */}
          <div className={`envelope-flap ${isOpening ? 'envelope-flap--open' : ''}`} />

          {/* Gold AA wax seal — dead-center wrapper immune to scale transforms */}
          <div className="envelope-seal-anchor">
            <div className={`envelope-seal ${isOpening ? 'envelope-seal--broken' : ''}`}>
              <MonogramCrest size={60} light />
            </div>
          </div>
        </div>

        <div
          className={`envelope-caption ${isOpening ? 'envelope-caption--fade' : ''}`}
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
            disabled={isOpening}
          >
            {isOpening ? 'Opening...' : 'Open Invitation'}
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
        </div>
      </div>
    </div>
  );
}
