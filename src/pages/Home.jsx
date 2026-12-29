import React from 'react';
import Navbar from '../components/Navbar';
import ScrollProgress from '../components/ScrollProgress';
import Hero from '../components/Hero';
import Blessings from '../components/Blessings';
import Countdown from '../components/Countdown';
import EventSection from '../components/EventSection';
import DressCode from '../components/DressCode';
import Venue from '../components/Venue';
import Footer from '../components/Footer';
import { EVENTS } from '../data/weddingData';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Blessings />
        <Countdown />
        {EVENTS.map((event, index) => (
          <EventSection key={event.id} event={event} index={index} />
        ))}
        <DressCode />
        <Venue />
      </main>
      <Footer />
    </>
  );
}

