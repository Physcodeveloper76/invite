import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_INFO } from '../data/weddingData';
import { GoldDivider } from './Ornaments';

function calculateTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    arrived: false,
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(WEDDING_INFO.countdownTargetISO),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_INFO.countdownTargetISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section id="countdown" className="section-pad countdown-section">
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <p className="eyebrow">Counting Down To Forever</p>
          <h2 className="section-title" style={{ marginTop: '0.4rem' }}>
            {timeLeft.arrived ? 'The Celebration Has Begun' : 'Until We Say Our Vows'}
          </h2>
          <GoldDivider width={200} />
          <p className="section-subtitle" style={{ marginTop: '0.9rem' }}>
            {WEDDING_INFO.countdownLabel} — {WEDDING_INFO.venue.name},{' '}
            {WEDDING_INFO.venue.addressLine}
          </p>
        </motion.div>

        <div className="countdown-grid" role="timer" aria-live="off">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              className="countdown-unit"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
            >
              <motion.p
                key={`${unit.label}-${unit.value}`}
                className="countdown-value"
                initial={{ opacity: 0.55, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                {unit.value}
              </motion.p>
              <p className="countdown-label">{unit.label}</p>
            </motion.div>
          ))}
        </div>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.68rem',
            letterSpacing: '0.12em',
            color: 'var(--brown-soft)',
            marginTop: '1.2rem',
            opacity: 0.8,
          }}
        >
          Countdown set to wedding morning (11 Feb 2027, IST) · Exact ceremony time to be shared by the families
        </p>
      </div>
    </section>
  );
}

