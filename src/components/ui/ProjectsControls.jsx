import { useState, useEffect } from 'react';
import { useScene } from '../../context/SceneContext';
import { projects } from '../../projects';

const PROJECT_COUNT = projects.length;

/**
 * ProjectsControls — DOM navigation bar rendered outside <Canvas>
 * Visible strictly inside the Projects room when no overlay is open.
 */
const ProjectsControls = () => {
  const { currentRoom, isInRoom, isTeleporting, overlayContent } = useScene();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleActiveChange = (e) => {
      if (typeof e.detail === 'number') {
        setActiveIndex(Math.max(0, Math.min(PROJECT_COUNT - 1, e.detail)));
      }
    };
    window.addEventListener('gallery-active-change', handleActiveChange);
    return () => window.removeEventListener('gallery-active-change', handleActiveChange);
  }, []);

  if (!isInRoom || currentRoom !== 'gallery' || isTeleporting || overlayContent) {
    return null;
  }

  const activeProject = projects[activeIndex] || projects[0];

  const goTo = (index) => {
    const clamped = Math.max(0, Math.min(PROJECT_COUNT - 1, index));
    setActiveIndex(clamped);
    window.dispatchEvent(new CustomEvent('gallery-goto', { detail: clamped }));
  };

  const openDetails = () => {
    window.dispatchEvent(new CustomEvent('gallery-open-active', { detail: activeIndex }));
  };

  return (
    <div
      data-gallery-controls="true"
      role="region"
      aria-label="Projects navigation"
      style={{
        position: 'fixed',
        left: '50%',
        bottom: 'max(18px, env(safe-area-inset-bottom))',
        transform: 'translateX(-50%)',
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        pointerEvents: 'none',
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 10px',
          background: 'rgba(255, 253, 248, 0.94)',
          border: '1.5px solid #1a1a1a',
          borderRadius: '12px',
          boxShadow: '3px 3px 0 rgba(26, 26, 26, 0.16)',
          backdropFilter: 'blur(6px)',
        }}
      >
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous project"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            border: '1px solid rgba(26,26,26,0.2)',
            background: activeIndex === 0 ? 'transparent' : '#f4efe4',
            color: activeIndex === 0 ? '#a1a1aa' : '#1a1a1a',
            fontWeight: 700,
            fontSize: '16px',
            cursor: activeIndex === 0 ? 'not-allowed' : 'pointer',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          ←
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '185px', padding: '0 6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', color: '#7b4d1e' }}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECT_COUNT).padStart(2, '0')}
            </span>
            <span style={{ fontFamily: "'Cabin Sketch', cursive", fontSize: '17px', fontWeight: 700, color: '#1a1a1a', lineHeight: 1.1 }}>
              {activeProject?.title}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '5px', marginTop: '4px' }}>
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`View project ${idx + 1}: ${p.title}`}
                style={{
                  width: idx === activeIndex ? '18px' : '7px',
                  height: '7px',
                  borderRadius: '99px',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  background: idx === activeIndex ? '#18423b' : 'rgba(26,26,26,0.22)',
                  transition: 'all 0.2s ease',
                }}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={openDetails}
          style={{
            height: '34px',
            padding: '0 12px',
            borderRadius: '8px',
            border: '1px solid #18423b',
            background: '#18423b',
            color: '#fffdf8',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          Details ↗
        </button>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          disabled={activeIndex === PROJECT_COUNT - 1}
          aria-label="Next project"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            border: '1px solid rgba(26,26,26,0.2)',
            background: activeIndex === PROJECT_COUNT - 1 ? 'transparent' : '#f4efe4',
            color: activeIndex === PROJECT_COUNT - 1 ? '#a1a1aa' : '#1a1a1a',
            fontWeight: 700,
            fontSize: '16px',
            cursor: activeIndex === PROJECT_COUNT - 1 ? 'not-allowed' : 'pointer',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          →
        </button>
      </div>
      <span
        style={{
          fontSize: '11px',
          fontWeight: 600,
          color: 'rgba(26,26,26,0.72)',
          background: 'rgba(255,253,248,0.84)',
          padding: '2px 10px',
          borderRadius: '99px',
          letterSpacing: '0.02em',
        }}
      >
        Scroll, drag, or use ← → keys · Click any card to inspect
      </span>
    </div>
  );
};

export default ProjectsControls;
