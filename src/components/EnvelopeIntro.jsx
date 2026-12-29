import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ILLUSTRATIONS, WEDDING_INFO } from '../data/weddingData';
import { GoldDivider, MonogramCrest } from './Ornaments';

/**
 * Cinema-grade 5-act Royal Envelope Opening Reveal
 * Pure GPU-accelerated CSS transitions/keyframes so clicking "Open Invitation"
 * ALWAYS plays identically on every phone, tablet, and desktop.
 */
export default function EnvelopeIntro({ onOpenComplete, onStartMusic }) {
  const [stage, setStage] = useState('sealed'); // sealed -> opening -> blooming -> fading
  const timersRef = useRef([]);

  const ambientPetals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 8.1) % 88)}%`,
        delay: `${(i * 0.9) % 7}s`,
        duration: `${10 + (i % 4) * 2.2}s`,
        size: 7 + (i % 3) * 3,
        variant: i % 3 === 0 ? 'petal--alt' : i % 3 === 1 ? '' : 'petal--ivory',
      })),
    [],
  );

  // 18 radial gold-sparkle burst particles radiating from the wax seal on click
  const burstParticles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const dist = 95 + (i % 3) * 38;
        return {
          id: i,
          tx: `${Math.cos(angle) * dist}px`,
          ty: `${Math.sin(angle) * dist}px`,
          size: i % 2 === 0 ? 7 : 5,
          delay: `${(i % 4) * 0.03}s`,
          isPetal: i % 3 === 0,
        };
      }),
    [],
  );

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

    // Act 1: seal breaks (0-0.35s) + flap opens (0.18-0.95s)
    // Act 2: card slides physically OUT from behind the front pocket (0.72-1.85s)
    // Act 3: once fully cleared, card floats forward while empty envelope fades (1.95s)
    // Act 4: dissolve cleanly into live Hero (2.95-3.75s)
    timersRef.current.push(
      window.setTimeout(() => setStage('blooming'), 1950),
      window.setTimeout(() => setStage('fading'), 2950),
      window.setTimeout(() => onOpenComplete?.(), 3750),
    );
  };

  const handleSkip = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    onOpenComplete?.();
  };

  const isOpening = stage !== 'sealed';
  const isBlooming = stage === 'blooming' || stage === 'fading';

  return (
    <div
      className={`envelope-overlay ${stage === 'fading' ? 'envelope-overlay--fading' : ''}`}
      role="dialog"
      aria-label="Open Aayushi and Asim wedding invitation"
    >
      {/* Ornate double-line royal folio border */}
      <div className="envelope-folio-border" aria-hidden="true" />

      {/* Ambient drifting petals & gold dust */}
      <div className="petals-layer" aria-hidden="true">
        {ambientPetals.map((p) => (
          <span
            key={p.id}
            className={`petal ${p.variant}`}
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
          className={`envelope-mantra ${isOpening ? 'envelope-caption--fade' : ''}`}
          style={{
            fontFamily: 'var(--font-devanagari)',
            fontSize: '1.02rem',
            letterSpacing: '0.09em',
            color: 'var(--brown)',
          }}
        >
          {WEDDING_INFO.mantra}
        </p>

        {/* 3D Royal Envelope Stage */}
        <div
          className={`envelope-box ${isOpening ? 'envelope-box--open' : ''} ${
            isBlooming ? 'envelope-box--bloom' : ''
          }`}
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          aria-label="Tap to open wedding invitation envelope"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          {/* Radiant golden backlight aura emerging when flap opens */}
          <div className={`envelope-aura ${isOpening ? 'envelope-aura--glow' : ''}`} />

          {/* Back shell with ornate gold-foil inner diamond liner */}
          <div className="envelope-back">
            <div className="envelope-gold-liner" />
          </div>

          {/* Rising royal invitation card */}
          <div
            className={`envelope-letter ${isOpening ? 'envelope-letter--rise' : ''} ${
              isBlooming ? 'envelope-letter--bloom' : ''
            }`}
          >
            <div className="envelope-letter-corner envelope-letter-corner--tl" />
            <div className="envelope-letter-corner envelope-letter-corner--br" />

            <MonogramCrest size={54} />
            <span
              className="eyebrow"
              style={{ fontSize: '0.52rem', letterSpacing: '0.26em', marginTop: '0.18rem' }}
            >
              Together With Their Families
            </span>
            <p
              className="script-heading"
              style={{
                fontSize: 'clamp(1.75rem, 5.2vw, 2.4rem)',
                color: 'var(--brown)',
                lineHeight: 1.05,
                marginTop: '0.15rem',
              }}
            >
              {WEDDING_INFO.coupleTitle}
            </p>
            <GoldDivider width={108} />
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.88rem',
                fontStyle: 'italic',
                color: 'var(--brown-soft)',
                marginTop: '0.12rem',
              }}
            >
              {WEDDING_INFO.dateRange}
            </p>
          </div>

          {/* Front envelope folds with subtle gold foil shimmer */}
          <div className="envelope-pocket-wrap">
            <div className="envelope-front-left" />
            <div className="envelope-front-right" />
            <div className="envelope-front-bottom" />
            <div className={`envelope-foil-shimmer ${isOpening ? 'envelope-foil-shimmer--off' : ''}`} />
          </div>

          {/* Top hinged 3D flap */}
          <div className={`envelope-flap ${isOpening ? 'envelope-flap--open' : ''}`}>
            <div className="envelope-flap-inner-gold" />
          </div>

          {/* Radial gold sparkle & petal burst when seal breaks */}
          {isOpening && (
            <div className="envelope-burst" aria-hidden="true">
              {burstParticles.map((pt) => (
                <span
                  key={pt.id}
                  className={pt.isPetal ? 'burst-petal' : 'burst-spark'}
                  style={{
                    '--tx': pt.tx,
                    '--ty': pt.ty,
                    width: `${pt.size}px`,
                    height: pt.isPetal ? `${pt.size * 1.4}px` : `${pt.size}px`,
                    animationDelay: pt.delay,
                  }}
                />
              ))}
            </div>
          )}

          {/* Sculpted double-ring scalloped gold wax seal */}
          <div className="envelope-seal-anchor">
            <div className={`envelope-seal ${isOpening ? 'envelope-seal--broken' : ''}`}>
              <span className="envelope-seal-ring" aria-hidden="true" />
              <MonogramCrest size={58} light />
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
            You Are Cordially Invited
          </p>
          <h1
            className="script-heading"
            style={{ fontSize: 'clamp(2.45rem, 7vw, 3.55rem)', color: 'var(--brown)' }}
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
            {isOpening ? 'Revealing Invitation...' : 'Open Invitation'}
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
            Tap the seal or button · Music plays gently on open
          </p>
        </div>
      </div>
    </div>
  );
}
