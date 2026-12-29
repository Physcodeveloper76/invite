import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/weddingData';
import { GoldDivider } from './Ornaments';

const CATEGORIES = ['All', 'Invitation Art', 'Celebration', 'Suite Keepsake', 'Detail Study'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const showNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev + 1) % filtered.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const activeItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="gallery" className="section-pad gallery-section">
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <p className="eyebrow">Art &amp; Memories</p>
          <h2 className="section-title" style={{ marginTop: '0.35rem' }}>
            Wedding Gallery
          </h2>
          <GoldDivider width={200} />
          <p className="section-subtitle" style={{ marginTop: '0.85rem' }}>
            Explore the illustrated invitation suite and detail vignettes. Real couple photographs can be added seamlessly in <code>src/assets/images/</code>.
          </p>
        </motion.div>

        <div className="gallery-filter-bar" role="tablist" aria-label="Filter gallery">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`gallery-filter-btn ${
                activeCategory === cat ? 'gallery-filter-btn--active' : ''
              }`}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="gallery-grid">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.25) }}
              className={`gallery-item ${
                item.aspect === 'landscape' ? 'gallery-item--landscape' : ''
              }`}
              onClick={() => openLightbox(idx)}
              aria-label={`View ${item.title}`}
            >
              <img src={item.src} alt={item.caption} loading="lazy" />
              <div className="gallery-caption">
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.62rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--champagne)',
                  }}
                >
                  {item.category}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    lineHeight: 1.2,
                    marginTop: '0.15rem',
                  }}
                >
                  {item.title}
                </p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              aria-label="Close gallery lightbox"
              style={{ top: '1.25rem', right: '1.25rem', transform: 'none' }}
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              style={{ left: 'clamp(0.75rem, 3vw, 2rem)' }}
            >
              <ChevronLeft size={22} />
            </button>

            <motion.div
              key={activeItem.id}
              className="lightbox-content"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeItem.src}
                alt={activeItem.caption}
                className="lightbox-img"
              />
              <div style={{ textAlign: 'center', color: 'var(--ivory)', maxWidth: '58ch' }}>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--champagne)',
                  }}
                >
                  {activeItem.category} · {lightboxIndex + 1} / {filtered.length}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.35rem',
                    marginTop: '0.2rem',
                  }}
                >
                  {activeItem.title}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1rem',
                    fontStyle: 'italic',
                    color: 'rgba(248, 243, 233, 0.8)',
                    marginTop: '0.15rem',
                  }}
                >
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              style={{ right: 'clamp(0.75rem, 3vw, 2rem)' }}
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

