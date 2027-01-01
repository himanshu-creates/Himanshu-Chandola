import { useEffect, useRef, useState, useCallback } from 'react';
import { PROFILE } from '../mobileData.js';

/**
 * MobileEntrance
 * Hand-drawn interactive doorway inspired by the desktop 3D entrance.
 * Supports:
 *  - Swipe up (touch drag) to walk down the stone path and push open the doors
 *  - Wheel / trackpad forward scroll
 *  - Direct tap on the entrance doors
 *  - Discreet "Skip intro" button for instant portfolio access
 * Uses authentic project sketch & painted door assets with GPU-accelerated CSS 3D transforms.
 */
export default function MobileEntrance({ onEnter, isExiting }) {
  const [progress, setProgress] = useState(0); // 0 (far) -> 1 (arrived & opening)
  const [isOpening, setIsOpening] = useState(false);
  const progressRef = useRef(0);
  const openingRef = useRef(false);
  const touchStartY = useRef(null);
  const touchStartProgress = useRef(0);
  const rafRef = useRef(null);
  const enterTimerRef = useRef(null);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const commitOpen = useCallback(() => {
    if (openingRef.current) return;
    openingRef.current = true;
    setIsOpening(true);
    setProgress(1);
    progressRef.current = 1;

    const delay = reducedMotion ? 160 : 1050;
    enterTimerRef.current = setTimeout(() => {
      onEnter();
    }, delay);
  }, [onEnter, reducedMotion]);

  const setApproach = useCallback(
    (next) => {
      if (openingRef.current) return;
      const clamped = Math.max(0, Math.min(1, next));
      progressRef.current = clamped;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setProgress(clamped);
        if (clamped >= 0.88) {
          commitOpen();
        }
      });
    },
    [commitOpen]
  );

  // Clean up timers & raf, and preload hero photos for an instant transition
  useEffect(() => {
    [PROFILE.portraitPhoto, PROFILE.travelPhoto].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    };
  }, []);

  // Touch swipe handlers (swipe UP walks forward toward the doors)
  const handleTouchStart = (e) => {
    if (openingRef.current) return;
    touchStartY.current = e.touches[0].clientY;
    touchStartProgress.current = progressRef.current;
  };

  const handleTouchMove = (e) => {
    if (openingRef.current || touchStartY.current === null) return;
    const deltaY = touchStartY.current - e.touches[0].clientY; // positive when swiping up
    const travel = Math.max(150, window.innerHeight * 0.28);
    setApproach(touchStartProgress.current + deltaY / travel);
  };

  const handleTouchEnd = () => {
    if (openingRef.current) return;
    touchStartY.current = null;
    // Gently settle back or commit forward based on threshold
    if (progressRef.current >= 0.38) {
      commitOpen();
    } else if (progressRef.current > 0) {
      setApproach(0);
    }
  };

  // Mouse wheel / trackpad support (for mobile emulators & small laptops)
  const handleWheel = (e) => {
    if (openingRef.current || Math.abs(e.deltaY) < 2) return;
    const step = e.deltaY / 360;
    setApproach(progressRef.current + step);
  };

  // Keyboard support (Enter / Space / ArrowUp / ArrowDown)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      commitOpen();
    }
  };

  // Visual interpolation values
  const p = isOpening ? 1 : progress;
  const paintOpacity = Math.min(1, p * 1.45);
  const stageScale = reducedMotion ? 1 : 1 + p * 0.36;
  const doorSwing = reducedMotion ? 0 : isOpening ? 82 : p * 14;
  const pathShift = reducedMotion ? 0 : p * 28;
  const wallLight = isOpening ? 1 : 0;

  return (
    <div
      className={`m-entrance ${isOpening ? 'is-opening' : ''} ${isExiting ? 'is-exiting' : ''}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
      role="region"
      aria-label="Portfolio entrance doors"
    >
      {/* Top minimal bar with monogram and discreet Skip Intro */}
      <div className="m-entrance__top">
        <span className="m-entrance__brand" aria-hidden="true">
          {PROFILE.shortMark}
        </span>
        <button
          type="button"
          className="m-entrance__skip"
          onClick={() => onEnter(true)}
        >
          Skip intro
        </button>
      </div>

      {/* Subtle intro header above doors */}
      <div className="m-entrance__heading" style={{ opacity: Math.max(0, 1 - p * 1.8) }}>
        <p className="m-entrance__eyebrow">{PROFILE.role}</p>
        <h1 className="m-entrance__title">{PROFILE.name}</h1>
      </div>

      {/* Perspective doorway stage */}
      <div className="m-entrance__stage-wrap">
        <div
          className="m-entrance__stage"
          style={{
            transform: `scale(${stageScale})`,
          }}
        >
          {/* Drafting paper wall backdrop with subtle brick lines */}
          <div className="m-entrance__brick-wall" aria-hidden="true" />

          {/* Doorway interactive container with flush perspective stone path */}
          <button
            type="button"
            className="m-entrance__doorway"
            onClick={commitOpen}
            onKeyDown={handleKeyDown}
            aria-label="Tap or swipe up to open the entrance doors and enter portfolio"
          >
            {/* Ground perspective stone path anchored flush to doorway threshold */}
            <div className="m-entrance__path-plane" aria-hidden="true">
              <img
                src="/textures/entrance/stone-path.webp"
                alt=""
                className="m-entrance__stone-path"
                style={{ transform: `translateY(-${pathShift * 0.4}%)` }}
                draggable="false"
              />
            </div>

            {/* Warm glowing interior revealed behind swinging doors */}
            <div
              className="m-entrance__portal"
              style={{ opacity: wallLight ? 1 : 0.25 + p * 0.75 }}
              aria-hidden="true"
            >
              <div className="m-entrance__portal-glow" />
              <img
                src={PROFILE.cloudAvatar}
                alt=""
                className="m-entrance__portal-avatar"
                draggable="false"
              />
            </div>

            {/* Left Door Panel (hinged on left edge) */}
            <div
              className="m-entrance__door m-entrance__door--left"
              style={{
                transform: `rotateY(-${doorSwing}deg)`,
              }}
            >
              <img
                src="/textures/doors/door_left_sketch.webp"
                alt=""
                className="m-entrance__door-img"
                draggable="false"
              />
              <img
                src="/textures/doors/door_left_painted.webp"
                alt=""
                className="m-entrance__door-img m-entrance__door-img--painted"
                style={{ opacity: paintOpacity }}
                draggable="false"
              />
            </div>

            {/* Right Door Panel (hinged on right edge) */}
            <div
              className="m-entrance__door m-entrance__door--right"
              style={{
                transform: `rotateY(${doorSwing}deg)`,
              }}
            >
              <img
                src="/textures/doors/door_right_sketch.webp"
                alt=""
                className="m-entrance__door-img"
                draggable="false"
              />
              <img
                src="/textures/doors/door_right_painted.webp"
                alt=""
                className="m-entrance__door-img m-entrance__door-img--painted"
                style={{ opacity: paintOpacity }}
                draggable="false"
              />
            </div>

            {/* Outer hand-drawn wooden frame */}
            <img
              src="/textures/doors/frame_sketch.webp"
              alt=""
              className="m-entrance__frame"
              draggable="false"
            />

            {/* Sitting sketch cat peeking beside the door */}
            <img
              src="/textures/entrance/cat_front_body.webp"
              alt=""
              className="m-entrance__cat"
              aria-hidden="true"
              draggable="false"
            />
          </button>
        </div>
      </div>

      {/* Bottom gesture prompt & progress bar */}
      <div className="m-entrance__footer" style={{ opacity: isOpening ? 0 : 1 }}>
        <div className="m-entrance__cue" aria-hidden="true">
          <svg
            className="m-entrance__chevron"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
          <span>Swipe up or tap doors to enter</span>
        </div>
        <div className="m-entrance__progress" aria-hidden="true">
          <span
            className="m-entrance__progress-fill"
            style={{ transform: `scaleX(${p})` }}
          />
        </div>
        <p className="m-entrance__desktop-note">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path d="M2 19h20" />
          </svg>
          <span>For the best experience, explore this portfolio on a desktop or laptop.</span>
        </p>
      </div>
    </div>
  );
}
