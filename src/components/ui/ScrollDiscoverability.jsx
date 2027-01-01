import { useState, useEffect, useRef, useCallback } from 'react';
import { useScene } from '../../context/SceneContext';
import '../../styles/ScrollDiscoverability.scss';

const HERO_REST_THRESHOLD_Z = 9.4;
const IDLE_DELAY_MS = 5000;

/**
 * ScrollDiscoverability — Desktop-only hero corridor scroll cue.
 * Shows a minimal hand-drawn mouse + chevrons + "Scroll to explore more"
 * sitting directly over the floor (zero boxes/pills/glassmorphism).
 * After 5s idle at the hero position, reveals "There's more ahead!" with
 * a self-drawing curved pencil arrow.
 */
const ScrollDiscoverability = () => {
  const { hasEntered, isInRoom, isTeleporting, overlayContent } = useScene();
  const [isAtHero, setIsAtHero] = useState(true);
  const [showIdleHint, setShowIdleHint] = useState(false);
  const [hasAdvanced, setHasAdvanced] = useState(false);
  const idleTimerRef = useRef(null);
  const lastZRef = useRef(11);

  const canShow = hasEntered && !isInRoom && !isTeleporting && !overlayContent;

  const clearIdleTimer = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  const armIdleTimer = useCallback(() => {
    clearIdleTimer();
    idleTimerRef.current = setTimeout(() => {
      if (lastZRef.current >= HERO_REST_THRESHOLD_Z) {
        setShowIdleHint(true);
      }
    }, IDLE_DELAY_MS);
  }, [clearIdleTimer]);

  // Listen to camera Z updates broadcast by useInfiniteCamera
  useEffect(() => {
    if (!canShow) {
      clearIdleTimer();
      setShowIdleHint(false);
      return;
    }

    const onCorridorZ = (e) => {
      const z = typeof e.detail === 'number' ? e.detail : 11;
      lastZRef.current = z;
      const atHero = z >= HERO_REST_THRESHOLD_Z;
      setIsAtHero(atHero);

      if (!atHero) {
        setHasAdvanced(true);
        setShowIdleHint(false);
        clearIdleTimer();
      } else {
        // Returned to hero — restore indicator and restart 5s idle timer
        armIdleTimer();
      }
    };

    window.addEventListener('corridor-scroll-z', onCorridorZ);
    if (lastZRef.current >= HERO_REST_THRESHOLD_Z) {
      armIdleTimer();
    }

    return () => {
      window.removeEventListener('corridor-scroll-z', onCorridorZ);
      clearIdleTimer();
    };
  }, [canShow, armIdleTimer, clearIdleTimer]);

  // Any subtle mouse scroll or key down resets idle cleanly
  useEffect(() => {
    if (!canShow || !isAtHero) return;
    const onActivity = () => {
      if (lastZRef.current >= HERO_REST_THRESHOLD_Z) {
        setShowIdleHint(false);
        armIdleTimer();
      }
    };
    window.addEventListener('keydown', onActivity);
    return () => window.removeEventListener('keydown', onActivity);
  }, [canShow, isAtHero, armIdleTimer]);

  const handleAdvance = () => {
    setShowIdleHint(false);
    clearIdleTimer();
    window.dispatchEvent(new CustomEvent('corridor-advance', { detail: { targetZ: -1.8 } }));
  };

  if (!canShow) return null;

  const isVisible = isAtHero;

  return (
    <div
      className={`scroll-disc ${isVisible ? 'is-visible' : 'is-hidden'} ${hasAdvanced ? 'is-returning' : ''}`}
      aria-live="polite"
    >
      {/* Smart 5-second idle handwritten note with self-drawing curved arrow */}
      <div
        className={`scroll-disc__idle ${showIdleHint && isVisible ? 'is-active' : ''}`}
        aria-hidden={!(showIdleHint && isVisible)}
      >
        <span className="scroll-disc__idle-text">There&apos;s more ahead!</span>
        <svg
          className="scroll-disc__idle-arrow"
          viewBox="0 0 110 68"
          width="104"
          height="64"
          fill="none"
          aria-hidden="true"
        >
          {/* Soft paper halo */}
          <path
            d="M 10 56 C 42 54, 72 42, 92 14"
            stroke="rgba(250,248,243,0.78)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Hand-drawn curved shaft pointing into the corridor */}
          <path
            className="scroll-disc__draw-shaft"
            d="M 10 56 C 42 54, 72 42, 92 14"
            stroke="#1f201e"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeDasharray="120"
          />
          {/* Sketchy arrowhead */}
          <path
            className="scroll-disc__draw-head"
            d="M 79 16 L 94 11 L 96 27"
            stroke="#1f201e"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="40"
          />
          {/* Playful underline swoosh beneath text */}
          <path
            className="scroll-disc__draw-underline"
            d="M 6 60 Q 46 66 84 58"
            stroke="rgba(31,32,30,0.55)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="90"
          />
        </svg>
      </div>

      {/* Minimal hand-drawn mouse + chevrons + "Scroll to explore more" */}
      <button
        type="button"
        className="scroll-disc__trigger"
        onClick={handleAdvance}
        aria-label="Scroll forward to explore more rooms in the corridor"
        tabIndex={isVisible ? 0 : -1}
      >
        <svg
          className="scroll-disc__mouse"
          viewBox="0 0 36 58"
          width="30"
          height="48"
          fill="none"
          aria-hidden="true"
        >
          {/* Paper contrast halo */}
          <path
            d="M 18 4 C 10 4 6 10 6 19 L 6 33 C 6 42 10.5 47 18 47 C 25.5 47 30 42 30 33 L 30 19 C 30 10 26 4 18 4 Z"
            stroke="rgba(250,248,243,0.9)"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Hand-drawn outer mouse silhouette */}
          <path
            d="M 18 4 C 10.2 4.3 6.2 9.8 6 19.2 C 5.8 25.4 6.1 28.8 6.2 33 C 6.4 41.8 10.6 46.8 18 47 C 25.4 46.8 29.7 41.8 29.9 33 C 30.1 28.4 30 24.5 29.8 19 C 29.5 9.8 25.6 4.2 18 4 Z"
            stroke="#1b1b19"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle second sketch pass */}
          <path
            d="M 17.5 5.2 C 11.5 5.6 7.4 10.8 7.3 19.5"
            stroke="rgba(27,27,25,0.42)"
            strokeWidth="1"
            strokeLinecap="round"
          />
          {/* Animated mouse wheel dot */}
          <rect
            className="scroll-disc__wheel"
            x="16.1"
            y="12"
            width="3.8"
            height="8.5"
            rx="1.9"
            fill="#1b1b19"
          />
        </svg>

        {/* Two animated hand-drawn chevrons */}
        <svg
          className="scroll-disc__chevrons"
          viewBox="0 0 28 24"
          width="24"
          height="20"
          fill="none"
          aria-hidden="true"
        >
          <path
            className="scroll-disc__chev scroll-disc__chev--1"
            d="M 5 4 Q 10 9 14 12 Q 18 9 23 4"
            stroke="rgba(250,248,243,0.9)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="scroll-disc__chev scroll-disc__chev--1"
            d="M 5 4 Q 10 9 14 12 Q 18 9 23 4"
            stroke="#1b1b19"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="scroll-disc__chev scroll-disc__chev--2"
            d="M 6 12 Q 10.5 16.5 14 19.5 Q 17.5 16.5 22 12"
            stroke="rgba(250,248,243,0.9)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="scroll-disc__chev scroll-disc__chev--2"
            d="M 6 12 Q 10.5 16.5 14 19.5 Q 17.5 16.5 22 12"
            stroke="#1b1b19"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <span className="scroll-disc__label">Scroll to explore more</span>
      </button>
    </div>
  );
};

export default ScrollDiscoverability;
