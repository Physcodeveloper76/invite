import React from 'react';
import { motion } from 'framer-motion';
import aaCrestDark from '../assets/illustrations/aa-monogram-crest.webp';
import aaCrestLight from '../assets/illustrations/aa-monogram-crest-light.webp';

/**
 * Couture Intertwined Double-A Wedding Monogram Crest (no date)
 * Renders true alpha-transparent high-resolution WebP artwork on every surface.
 */
export function MonogramCrest({ className = '', size = 156, light = false }) {
  return (
    <img
      src={light ? aaCrestLight : aaCrestDark}
      alt="Aayushi & Asim AA Monogram Crest"
      width={size}
      height={size}
      className={`aa-monogram-crest ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'contain',
        display: 'block',
        userSelect: 'none',
        pointerEvents: 'none',
      }}
      draggable={false}
    />
  );
}

/**
 * Gold horizontal diamond divider from every page of the PDF:  ——— • ◆ • ———
 */
export function GoldDivider({ className = '', width = 220, light = false }) {
  const color = light ? '#E8D7B7' : '#B89450';
  return (
    <motion.div
      className={`gold-divider ${className}`}
      aria-hidden="true"
      initial={{ opacity: 0, scaleX: 0.4 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', transformOrigin: 'center' }}
    >
      <svg width={width} height="18" viewBox="0 0 220 18" fill="none">
        <line x1="6" y1="9" x2="86" y2="9" stroke={color} strokeWidth="0.9" strokeOpacity="0.8" />
        <circle cx="96" cy="9" r="1.9" fill={color} />
        <path d="M110 2.5 L116.5 9 L110 15.5 L103.5 9 Z" fill={color} />
        <circle cx="124" cy="9" r="1.9" fill={color} />
        <line x1="134" y1="9" x2="214" y2="9" stroke={color} strokeWidth="0.9" strokeOpacity="0.8" />
      </svg>
    </motion.div>
  );
}

/**
 * Delicate Lotus Flower Motif (inspired by Page 7 & Wedding card)
 */
export function LotusMotif({ size = 48, className = '', color = '#D97B9B', gold = '#B89450' }) {
  return (
    <svg
      width={size}
      height={size * 0.72}
      viewBox="0 0 80 58"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M40 6 C46 18 47 32 40 44 C33 32 34 18 40 6 Z" fill={color} fillOpacity="0.88" />
      <path d="M40 44 C26 36 18 24 22 14 C31 18 37 29 40 44 Z" fill={color} fillOpacity="0.72" />
      <path d="M40 44 C54 36 62 24 58 14 C49 18 43 29 40 44 Z" fill={color} fillOpacity="0.72" />
      <path d="M40 45 C22 44 10 36 8 24 C18 25 30 33 40 45 Z" fill={color} fillOpacity="0.52" />
      <path d="M40 45 C58 44 70 36 72 24 C62 25 50 33 40 45 Z" fill={color} fillOpacity="0.52" />
      <path d="M22 48 Q40 54 58 48" stroke={gold} strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <circle cx="40" cy="49" r="2.2" fill={gold} />
    </svg>
  );
}

/**
 * Art Deco Sangeet Fan Motif (matches Page 5 golden concentric arches)
 */
export function DecoFanBackground({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 220"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      aria-hidden="true"
    >
      {[120, 360, 600, 840, 1080].map((cx, idx) => (
        <g key={idx} opacity={idx % 2 === 0 ? 0.22 : 0.14}>
          {[60, 85, 110, 135, 160].map((r) => (
            <path
              key={r}
              d={`M ${cx - r} 220 A ${r} ${r} 0 0 1 ${cx + r} 220`}
              stroke="#D9B44A"
              strokeWidth="1"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

/**
 * Subtle Corner Filigree Bracket for luxury editorial cards
 */
export function CornerFiligree({ position = 'tl', color = '#B89450', size = 28 }) {
  const transforms = {
    tl: 'scale(1, 1)',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      style={{
        transform: transforms[position],
        pointerEvents: 'none',
      }}
    >
      <path d="M2 34 L2 10 C2 5.6 5.6 2 10 2 L34 2" stroke={color} strokeWidth="1" strokeOpacity="0.65" />
      <path d="M7 22 L7 11 C7 8.8 8.8 7 11 7 L22 7" stroke={color} strokeWidth="0.7" strokeOpacity="0.45" />
      <circle cx="5.5" cy="5.5" r="1.5" fill={color} fillOpacity="0.75" />
    </svg>
  );
}
