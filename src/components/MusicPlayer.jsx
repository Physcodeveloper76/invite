import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import weddingMelody from '../assets/audio/wedding-melody.wav';

export default function MusicPlayer({ shouldPlayTrigger }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Only start playback after explicit visitor gesture (clicking Open Invitation)
  useEffect(() => {
    if (!shouldPlayTrigger) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.42;
    audio.play().then(
      () => setIsPlaying(true),
      () => setIsPlaying(false),
    );
  }, [shouldPlayTrigger]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.volume = 0.42;
      audio.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false),
      );
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <div className="music-player" role="region" aria-label="Wedding background music controls">
      <audio ref={audioRef} src={weddingMelody} loop preload="none" />

      <div className="music-bars" aria-hidden="true">
        <span className={`music-bar ${isPlaying && !isMuted ? 'music-bar--playing' : ''}`} />
        <span className={`music-bar ${isPlaying && !isMuted ? 'music-bar--playing' : ''}`} />
        <span className={`music-bar ${isPlaying && !isMuted ? 'music-bar--playing' : ''}`} />
      </div>

      <button
        type="button"
        className="music-btn"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause music' : 'Play wedding melody'}
      >
        {isPlaying ? <Pause size={15} /> : <Play size={15} style={{ marginLeft: '2px' }} />}
      </button>

      <button
        type="button"
        className="music-btn music-btn--ghost"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>
    </div>
  );
}

