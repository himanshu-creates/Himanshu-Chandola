import { useState, useEffect, useCallback } from 'react';
import AIChatModal from '../components/ui/AIChatModal.jsx';
import MobileEntrance from './components/MobileEntrance.jsx';
import MobileNav from './components/MobileNav.jsx';
import MobileHero from './components/MobileHero.jsx';
import MobileProjects from './components/MobileProjects.jsx';
import MobileAbout from './components/MobileAbout.jsx';
import MobileSkills from './components/MobileSkills.jsx';
import MobileBeyondDesign from './components/MobileBeyondDesign.jsx';
import MobileContact from './components/MobileContact.jsx';
import MobileFooter from './components/MobileFooter.jsx';
import MobileLightbox from './components/MobileLightbox.jsx';
import { NAV_SECTIONS } from './mobileData.js';

const ROUTE_TO_SECTION = {
  '/': 'home',
  '/projects': 'projects',
  '/gallery': 'projects',
  '/about': 'about',
  '/studio': 'beyond',
  '/contact': 'contact',
};

function getInitialSection() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  return ROUTE_TO_SECTION[path] || 'home';
}

export default function MobileExperience() {
  const initialSection = getInitialSection();
  const isDeepLink = initialSection !== 'home';

  const [hasEntered, setHasEntered] = useState(isDeepLink);
  const [entranceExiting, setEntranceExiting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(initialSection);
  const [activePhoto, setActivePhoto] = useState(null);

  // Sync entrance scroll lock cleanly
  useEffect(() => {
    if (!hasEntered) {
      document.body.style.overflow = 'hidden';
      document.documentElement.classList.add('m-entrance-lock');
    } else {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('m-entrance-lock');
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('m-entrance-lock');
    };
  }, [hasEntered]);

  // Update document title on section change
  useEffect(() => {
    const match = NAV_SECTIONS.find((s) => s.id === activeSection);
    if (match && hasEntered) {
      document.title =
        match.id === 'home'
          ? 'Himanshu Chandola | Product Designer & UI/UX Designer'
          : `${match.label} — Himanshu Chandola · Product Designer`;
    } else if (!hasEntered) {
      document.title = 'Himanshu Chandola | Product Designer & UI/UX Designer';
    }
  }, [activeSection, hasEntered]);

  // Scroll to deep-linked section once entered
  useEffect(() => {
    if (hasEntered && isDeepLink) {
      const target = document.getElementById(initialSection);
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto' }));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll-spy for active section in navigation
  useEffect(() => {
    if (!hasEntered) return;
    const ids = NAV_SECTIONS.map((s) => s.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hasEntered]);

  const handleEnter = useCallback((instant = false) => {
    if (instant) {
      setHasEntered(true);
      setEntranceExiting(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    setEntranceExiting(true);
    setTimeout(() => {
      setHasEntered(true);
      setEntranceExiting(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 320);
  }, []);

  const handleReplayEntrance = useCallback(() => {
    setMenuOpen(false);
    setActiveSection('home');
    setHasEntered(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (window.location.pathname !== '/') {
      window.history.replaceState(null, '', '/' + window.location.search);
    }
  }, []);

  const handleNavigate = useCallback((section) => {
    setActiveSection(section.id);
    const el = document.getElementById(section.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (section.route && window.location.pathname !== section.route) {
      window.history.replaceState(null, '', section.route + window.location.search);
    }
  }, []);

  const handleOpenChat = useCallback(() => {
    window.dispatchEvent(new CustomEvent('openAIChat'));
  }, []);

  return (
    <div className="m-app">
      {!hasEntered ? (
        <MobileEntrance onEnter={handleEnter} isExiting={entranceExiting} />
      ) : (
        <>
          <MobileNav
            activeSection={activeSection}
            menuOpen={menuOpen}
            setMenuOpen={setMenuOpen}
            onNavigate={handleNavigate}
            onOpenChat={handleOpenChat}
            onReplayEntrance={handleReplayEntrance}
          />

          <main className="m-main">
            <MobileHero
              onExploreProjects={() => handleNavigate(NAV_SECTIONS[1])}
              onContact={() => handleNavigate(NAV_SECTIONS[5])}
              onOpenChat={handleOpenChat}
              onOpenPhoto={setActivePhoto}
            />
            <MobileProjects />
            <MobileAbout />
            <MobileSkills />
            <MobileBeyondDesign />
            <MobileContact onOpenChat={handleOpenChat} />
          </main>

          <MobileFooter
            onReplayEntrance={handleReplayEntrance}
            onScrollTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />

          <MobileLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
          <AIChatModal />
        </>
      )}
    </div>
  );
}
