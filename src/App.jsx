import React, { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import EnvelopeIntro from './components/EnvelopeIntro';
import MusicPlayer from './components/MusicPlayer';
import Home from './pages/Home';

export default function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const [musicTrigger, setMusicTrigger] = useState(0);

  const handleStartMusic = () => {
    setMusicTrigger((prev) => prev + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <Home />

      <AnimatePresence>
        {introOpen && (
          <EnvelopeIntro
            onOpenComplete={() => setIntroOpen(false)}
            onStartMusic={handleStartMusic}
          />
        )}
      </AnimatePresence>

      <MusicPlayer shouldPlayTrigger={musicTrigger} />
    </MotionConfig>
  );
}

