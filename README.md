# Aayushi & Asim — Interactive Wedding Invitation Website

A luxury, mobile-first, fully interactive Indian wedding invitation website for **Aayushi & Asim** (10 & 11 February 2027 · Imperial Palace, Datala Road, Chandrapur), crafted from the original 7-page wedding invitation PDF.

## Tech Stack
- **React 18** + **Vite 6** (JavaScript)
- **Framer Motion** for envelope reveal, scroll choreography, parallax, and lightbox transitions
- **Lucide React** for crisp minimal icons
- **Modern CSS3** with bespoke botanical SVG crests, floating petals, starry skies, and responsive mobile-first layouts

## Features
- **3D Envelope Opening Screen** with gold `AA` wax seal monogram, floral vines, brass elephant accents, skip-intro control, and click-gated audio playback.
- **Cinematic Hero** with mantra (`|| श्री गणेशाय नमः ||`), couple names, dates, venue, floating flower petals, and scroll indicator.
- **Family Blessings Section** honoring Lord Shiva & Maa Parvati and the Dhande & Argelwar families.
- **Live Countdown Timer** updating every second toward wedding morning (11 February 2027, IST).
- **Interactive "At a Glance" Event Timeline** framed by the marigold & mango-leaf toran.
- **Four Individually Themed Event Sections**:
  - Engagement (`10 Feb 2027 · 10:00 AM` · Traditional)
  - Carnival & Haldi (`10 Feb 2027 · 1:00 PM` · Pastels, florals or both)
  - Sangeet (`10 Feb 2027 · 6:00 PM` · Glitter, shimmer & party wear)
  - Wedding (`11 Feb 2027 · Morning` · Traditional)
- **Interactive Dress Code Experience** with clickable swatches, HEX readout & copy button, and watercolor/fabric inspiration moodboards.
- **Venue & Directions** with direct Google Maps links using the verified venue address.
- **RSVP Form** with validation, animated confirmation, transparent **Local Demo Mode** notice, and optional `VITE_RSVP_API_URL` hook for Express + MongoDB Atlas.
- **Filterable Gallery & Lightbox** with keyboard navigation (`←`, `→`, `Esc`) and replaceable assets.
- **Minimal Floating Music Player** (play/pause, mute/unmute, no forced autoplay).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Replacing Assets

- **Couple Photos / Gallery**: Add images to `src/assets/images/` and import them in `src/data/weddingData.js` inside `GALLERY_ITEMS`.
- **Wedding Music**: Replace `src/assets/audio/wedding-melody.wav` with your licensed MP3/WAV track (update the import path in `src/components/MusicPlayer.jsx` if changing file extension).
- **Dress Code Inspiration**: Add optional moodboard photos for Haldi/Sangeet in `src/assets/images/` and render them inside `src/components/DressCode.jsx`.

## Optional RSVP Backend (Express + MongoDB Atlas)

The frontend works standalone with zero backend. When you deploy a lightweight Node.js/Express + MongoDB Atlas API accepting `POST` JSON `{ name, attendees, phone, events, message, submittedAt }`, set:

```env
VITE_RSVP_API_URL=https://your-rsvp-api.example.com/api/rsvp
```

in your `.env` or Vercel Environment Variables dashboard.

## Deploy to Vercel

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework Preset is automatically detected as **Vite** (`npm run build`, output `dist`).
4. (Optional) Add `VITE_RSVP_API_URL` in Project Settings → Environment Variables.
5. Click **Deploy**.

