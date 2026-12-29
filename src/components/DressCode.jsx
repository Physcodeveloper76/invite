import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import dressTraditionalImg from '../assets/images/dress-traditional.webp';
import { DRESS_CODE_GUIDES, HALDI_PALETTE, SANGEET_PALETTE } from '../data/weddingData';
import { GoldDivider } from './Ornaments';

function FabricMosaic({ palette, variant }) {
  const isSangeet = variant === 'navy';
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridTemplateRows: 'repeat(2, 1fr)',
        gap: '4px',
        width: '100%',
        height: '100%',
        padding: '6px',
        background: isSangeet ? '#06101F' : '#F4EBDA',
      }}
      aria-hidden="true"
    >
      {palette.map((sw) => (
        <div
          key={sw.name}
          style={{
            background: sw.finish || sw.hex,
            borderRadius: '4px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '0.45rem',
            boxShadow: isSangeet
              ? 'inset 0 0 18px rgba(255,255,255,0.14)'
              : 'inset 0 0 18px rgba(255,255,255,0.35)',
          }}
        >
          {/* Subtle silk shimmer / organza weave sheen */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: isSangeet
                ? 'radial-gradient(circle at 28% 22%, rgba(255,255,255,0.35) 0%, transparent 45%)'
                : 'linear-gradient(125deg, rgba(255,255,255,0.38) 0%, transparent 55%)',
            }}
          />
          <span
            style={{
              position: 'relative',
              zIndex: 1,
              fontFamily: 'var(--font-sans)',
              fontSize: '0.62rem',
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              fontWeight: 500,
              color:
                sw.name === 'Purple' || sw.name === 'Wine'
                  ? 'rgba(255,255,255,0.92)'
                  : '#3F3025',
              textShadow:
                sw.name === 'Purple' || sw.name === 'Wine'
                  ? '0 1px 4px rgba(0,0,0,0.4)'
                  : '0 1px 3px rgba(255,255,255,0.6)',
            }}
          >
            {sw.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function DressCode() {
  const [selectedByGuide, setSelectedByGuide] = useState({
    'traditional-guide': DRESS_CODE_GUIDES[0].palette[1],
    'haldi-guide': HALDI_PALETTE[0],
    'sangeet-guide': SANGEET_PALETTE[0],
  });
  const [copiedHex, setCopiedHex] = useState(null);

  const handleSelectSwatch = (guideId, swatch) => {
    setSelectedByGuide((prev) => ({ ...prev, [guideId]: swatch }));
  };

  const handleCopyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      // Clipboard optional in non-HTTPS contexts
    }
  };

  return (
    <section id="dress-code" className="section-pad dresscode-section">
      <div className="container">
        <motion.div
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <p className="eyebrow">Style &amp; Inspiration</p>
          <h2 className="section-title" style={{ marginTop: '0.35rem' }}>
            Dress Code Palette
          </h2>
          <GoldDivider width={200} />
          <p className="section-subtitle" style={{ marginTop: '0.85rem' }}>
            Click any swatch below to inspect its shade name and HEX value as inspiration for your celebration attire.
          </p>
        </motion.div>

        <div className="dresscode-grid">
          {DRESS_CODE_GUIDES.map((guide, idx) => {
            const activeSwatch = selectedByGuide[guide.id] || guide.palette[0];
            const isNavy = guide.theme === 'navy';
            const isCream = guide.theme === 'cream';

            return (
              <motion.article
                key={guide.id}
                className={`dresscode-card ${isNavy ? 'dresscode-card--navy' : ''} ${
                  isCream ? 'dresscode-card--cream' : ''
                }`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.09 }}
              >
                <div className="dresscode-inspo-img-wrap">
                  {guide.id === 'traditional-guide' ? (
                    <img
                      src={dressTraditionalImg}
                      alt="Watercolor moodboard of traditional Indian Banarasi silks, jasmine, lotus petals, brass jhumkas and bangles"
                      className="dresscode-inspo-img"
                      loading="lazy"
                    />
                  ) : (
                    <FabricMosaic palette={guide.palette} variant={guide.theme} />
                  )}
                </div>

                <div className="dresscode-card-body">
                  <p
                    className={`eyebrow ${isNavy ? 'eyebrow--light' : ''}`}
                    style={{ fontSize: '0.64rem' }}
                  >
                    {guide.title}
                  </p>
                  <h3
                    className="script-heading"
                    style={{
                      fontSize: 'clamp(1.9rem, 3.2vw, 2.35rem)',
                      color: isNavy ? 'var(--champagne)' : 'var(--brown)',
                      marginTop: '0.2rem',
                      marginBottom: '0.55rem',
                    }}
                  >
                    {guide.subtitle}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.02rem',
                      color: isNavy ? 'rgba(248, 243, 233, 0.8)' : 'var(--brown-soft)',
                      lineHeight: 1.55,
                    }}
                  >
                    {guide.description}
                  </p>

                  {/* Interactive Swatches */}
                  <div
                    className="swatch-grid"
                    role="group"
                    aria-label={`${guide.title} colour swatches`}
                  >
                    {guide.palette.map((sw) => {
                      const isSelected = activeSwatch.name === sw.name;
                      return (
                        <motion.button
                          key={sw.name}
                          type="button"
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.94 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                          className={`swatch-btn ${isSelected ? 'swatch-btn--selected' : ''}`}
                          style={{ background: sw.finish || sw.hex }}
                          onClick={() => handleSelectSwatch(guide.id, sw)}
                          aria-label={`${sw.name} (${sw.hex})`}
                          aria-pressed={isSelected}
                          title={`${sw.name} · ${sw.hex}`}
                        />
                      );
                    })}
                  </div>

                  {/* Active Swatch Readout */}
                  <div className="swatch-readout-wrap">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSwatch.name}
                        className="swatch-readout"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                      >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: activeSwatch.finish || activeSwatch.hex,
                          border: '1px solid rgba(184,148,80,0.45)',
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <p className="swatch-readout-name">{activeSwatch.name}</p>
                        <p
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '0.84rem',
                            fontStyle: 'italic',
                            opacity: 0.78,
                            lineHeight: 1.2,
                          }}
                        >
                          {activeSwatch.note}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="swatch-readout-hex"
                      onClick={() => handleCopyHex(activeSwatch.hex)}
                      aria-label={`Copy hex code ${activeSwatch.hex}`}
                      title="Copy HEX value"
                    >
                      <span>{activeSwatch.hex}</span>
                      {copiedHex === activeSwatch.hex ? (
                        <Check size={13} style={{ color: isNavy ? '#A7E6B7' : '#344B35' }} />
                      ) : (
                        <Copy size={12} />
                      )}
                    </button>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
