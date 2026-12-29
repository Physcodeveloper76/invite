import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, WEDDING_INFO } from '../data/weddingData';
import { GoldDivider, MonogramCrest } from './Ornaments';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <nav className="navbar-inner" aria-label="Primary Navigation">
          <a href="#top" className="navbar-brand" aria-label="Aayushi & Asim Home">
            <MonogramCrest size={42} />
            <span>Aayushi &amp; Asim</span>
          </a>

          <ul className="navbar-links">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="navbar-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="navbar-mobile-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-label="Mobile Navigation Menu"
          >
            <button
              type="button"
              className="navbar-mobile-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              style={{ position: 'absolute', top: '1rem', right: '1.25rem' }}
            >
              <X size={20} />
            </button>

            <MonogramCrest size={110} />
            <GoldDivider width={160} />

            {NAV_LINKS.map((item, idx) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="mobile-drawer-link"
                onClick={handleNavClick}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * idx }}
              >
                {item.label}
              </motion.a>
            ))}

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.68rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--brown-soft)',
                marginTop: '1rem',
              }}
            >
              {WEDDING_INFO.dateRange}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

