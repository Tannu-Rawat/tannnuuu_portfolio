import { useRef, useState } from 'react';
import backgroundMusic from '../assets/audio/Your_name.mp3';

export default function Jukebox({ music }) {
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [errored, setErrored] = useState(false);

  const toggle = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    audio
      .play()
      .then(() => {
        setPlaying(true);
        setErrored(false);
      })
      .catch(() => {
        /*
          No audio file yet.
          Keep the visual interaction alive.
        */
        setErrored(true);
        setPlaying(true);
      });
  };

  return (
    <div
      className={`jukebox ${playing ? 'jukebox--playing' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={playing ? 'Stop music' : 'Play music'}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <audio
        ref={audioRef}
        src={music?.src}
        loop
        onEnded={() => setPlaying(false)}
        onError={() => setErrored(true)}
      />

      <div className="jukebox__body">

        {/* Vinyl */}
        <div
          className={`jukebox__vinyl ${
            playing ? 'is-spinning' : ''
          }`}
        >
          <div className="jukebox__vinyl-center" />
        </div>

        {/* Tonearm */}
        <div
          className={`jukebox__arm ${
            playing ? 'is-playing' : ''
          }`}
        >
          <span className="jukebox__needle" />
        </div>

      </div>

      <div className="jukebox__label">
        {playing ? (
          <span>
            ♪ Now playing
            {errored ? ' (add a track!)' : ''}
          </span>
        ) : (
          <span>tap to play ♪</span>
        )}
      </div>
    </div>
  );
}