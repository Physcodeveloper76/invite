import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CheckCircle2, Heart, Info, Loader2 } from 'lucide-react';
import { EVENTS } from '../data/weddingData';
import { CornerFiligree, GoldDivider } from './Ornaments';

const API_URL = (import.meta.env.VITE_RSVP_API_URL || '').trim();
const STORAGE_KEY = 'aayushi_asim_rsvp_demo_v1';

const initialForm = {
  name: '',
  attendees: '2',
  phone: '',
  events: ['engagement', 'haldi', 'sangeet', 'wedding'],
  message: '',
};

export default function RSVP() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [submitMode, setSubmitMode] = useState('demo'); // demo | server
  const [errorMsg, setErrorMsg] = useState('');

  const isBackendConfigured = Boolean(API_URL);

  const toggleEvent = (eventId) => {
    setForm((prev) => {
      const exists = prev.events.includes(eventId);
      return {
        ...prev,
        events: exists
          ? prev.events.filter((id) => id !== eventId)
          : [...prev.events, eventId],
      };
    });
    if (errors.events) setErrors((prev) => ({ ...prev, events: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const count = Number(form.attendees);
    if (!Number.isFinite(count) || count < 1 || count > 20) {
      next.attendees = 'Please choose between 1 and 20 guests.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.phone = 'Please enter a valid contact number.';
    }
    if (form.events.length === 0) {
      next.events = 'Please select at least one celebration you plan to attend.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      attendees: Number(form.attendees),
      phone: form.phone.trim(),
      events: form.events,
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    setStatus('submitting');

    if (isBackendConfigured) {
      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Unable to reach the RSVP server right now.');
        }
        setSubmitMode('server');
        setStatus('success');
      } catch (err) {
        setStatus('error');
        setErrorMsg(
          err.message ||
            'Could not save your RSVP to the server. Please try again shortly.',
        );
      }
      return;
    }

    // Local-only demo mode — clearly disclosed to the visitor
    window.setTimeout(() => {
      try {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        localStorage.setItem(STORAGE_KEY, JSON.stringify([payload, ...existing]));
      } catch {
        // Ignore storage quota / privacy mode issues
      }
      setSubmitMode('demo');
      setStatus('success');
    }, 550);
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setStatus('idle');
    setErrorMsg('');
  };

  return (
    <section id="rsvp" className="section-pad rsvp-section">
      <div className="container">
        <motion.div
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <p className="eyebrow">Kindly Respond</p>
          <h2 className="section-title" style={{ marginTop: '0.35rem' }}>
            RSVP
          </h2>
          <GoldDivider width={190} />
          <p className="section-subtitle" style={{ marginTop: '0.85rem' }}>
            Your presence and blessings mean the world to us. Please share which celebrations you will join.
          </p>
        </motion.div>

        <motion.div
          className="editorial-frame rsvp-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
        >
          <div style={{ position: 'absolute', top: 10, left: 10 }}>
            <CornerFiligree position="tl" size={24} />
          </div>
          <div style={{ position: 'absolute', top: 10, right: 10 }}>
            <CornerFiligree position="tr" size={24} />
          </div>
          <div style={{ position: 'absolute', bottom: 10, left: 10 }}>
            <CornerFiligree position="bl" size={24} />
          </div>
          <div style={{ position: 'absolute', bottom: 10, right: 10 }}>
            <CornerFiligree position="br" size={24} />
          </div>

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                style={{ textAlign: 'center', paddingBlock: '1.5rem' }}
              >
                <CheckCircle2
                  size={52}
                  style={{ color: 'var(--green)', margin: '0 auto 1rem' }}
                />
                <h3
                  className="script-heading"
                  style={{ fontSize: 'clamp(2.2rem, 5vw, 3rem)', color: 'var(--brown)' }}
                >
                  Thank you, {form.name.trim()}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    color: 'var(--brown-soft)',
                    maxWidth: '42ch',
                    margin: '0.6rem auto 1.2rem',
                  }}
                >
                  {submitMode === 'server'
                    ? 'Your RSVP has been recorded successfully. We cannot wait to welcome you at Imperial Palace!'
                    : 'Your response has been previewed and saved locally in this browser (Demo Mode — no RSVP backend server is connected yet).'}
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    marginBottom: '1.4rem',
                  }}
                >
                  {EVENTS.filter((ev) => form.events.includes(ev.id)).map((ev) => (
                    <span key={ev.id} className="event-dress-pill">
                      <Heart size={12} style={{ color: 'var(--lotus)' }} />
                      {ev.title}
                    </span>
                  ))}
                </div>

                <button type="button" className="btn-outline-gold" onClick={handleReset}>
                  Update or Add Another Response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="form-grid"
              >
                <div className="form-grid form-grid--2">
                  <div className="field-group">
                    <label htmlFor="rsvp-name" className="field-label">
                      Guest Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      className="field-input"
                      placeholder="e.g. Rohan & Priya Deshmukh"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      autoComplete="name"
                    />
                    {errors.name && (
                      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', color: '#9E3232' }}>
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="field-group">
                    <label htmlFor="rsvp-attendees" className="field-label">
                      Number of Attendees *
                    </label>
                    <select
                      id="rsvp-attendees"
                      className="field-select"
                      value={form.attendees}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, attendees: e.target.value }))
                      }
                    >
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={String(n)}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    {errors.attendees && (
                      <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', color: '#9E3232' }}>
                        {errors.attendees}
                      </span>
                    )}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="rsvp-phone" className="field-label">
                    Contact Number *
                  </label>
                  <input
                    id="rsvp-phone"
                    type="tel"
                    className="field-input"
                    placeholder="+91 98XXX XXXXX"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    autoComplete="tel"
                  />
                  {errors.phone && (
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', color: '#9E3232' }}>
                      {errors.phone}
                    </span>
                  )}
                </div>

                <fieldset className="field-group" style={{ border: 'none' }}>
                  <legend className="field-label" style={{ marginBottom: '0.45rem' }}>
                    Events You Plan to Attend *
                  </legend>
                  <div className="event-checkbox-grid">
                    {EVENTS.map((ev) => {
                      const checked = form.events.includes(ev.id);
                      return (
                        <label
                          key={ev.id}
                          className={`event-check-pill ${checked ? 'event-check-pill--checked' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleEvent(ev.id)}
                            style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }}
                          />
                          <span
                            aria-hidden="true"
                            style={{
                              width: '19px',
                              height: '19px',
                              borderRadius: '4px',
                              border: `1.5px solid ${checked ? 'var(--green)' : 'var(--gold)'}`,
                              background: checked ? 'var(--green)' : 'transparent',
                              color: '#fff',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {checked && <Check size={12} strokeWidth={3} />}
                          </span>
                          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', fontWeight: 600 }}>
                              {ev.title}
                            </span>
                            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.66rem', color: 'var(--brown-soft)' }}>
                              {ev.shortDate} · {ev.timeOnly}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.events && (
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.74rem', color: '#9E3232' }}>
                      {errors.events}
                    </span>
                  )}
                </fieldset>

                <div className="field-group">
                  <label htmlFor="rsvp-message" className="field-label">
                    Optional Message for the Couple
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    className="field-textarea"
                    placeholder="Share your blessings, wishes, or dietary note..."
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  />
                </div>

                {status === 'error' && errorMsg && (
                  <p
                    role="alert"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.8rem',
                      color: '#9E3232',
                      background: 'rgba(158, 50, 50, 0.08)',
                      padding: '0.7rem 0.95rem',
                      borderRadius: '6px',
                    }}
                  >
                    {errorMsg}
                  </p>
                )}

                <div style={{ textAlign: 'center', marginTop: '0.4rem' }}>
                  <button
                    type="submit"
                    className="btn-luxury"
                    disabled={status === 'submitting'}
                    style={{ minWidth: '230px' }}
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        Confirming...
                      </>
                    ) : (
                      'Confirm Attendance'
                    )}
                  </button>
                </div>

                {!isBackendConfigured && (
                  <div className="demo-notice" role="note">
                    <Info
                      size={14}
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: '0.4rem', color: 'var(--gold-dark)' }}
                    />
                    <strong>Local Demo Mode:</strong> No RSVP API endpoint is currently configured
                    (<code>VITE_RSVP_API_URL</code> is empty). Submissions are saved only in your
                    browser’s <code>localStorage</code> and are not sent to a server. Connect your
                    Node.js/Express + MongoDB Atlas API later via environment variable.
                  </div>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

