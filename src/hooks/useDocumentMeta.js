import { useEffect, useRef } from 'react';
import { useScene } from '../context/SceneContext';

/**
 * useDocumentMeta — Dynamic Meta Tags & Virtual Routing (History API)
 * 
 * Updates the browser URL, page title, and meta description
 * whenever the user enters/exits a 3D room. Also handles the
 * browser back/forward buttons for seamless navigation.
 */

const ROOM_META = {
    null: {
        path: '/',
        title: 'Himanshu Chandola — Product Designer | UI/UX Designer',
        description: 'Personal 3D interactive portfolio of Himanshu Chandola, Product Designer & UI/UX Designer. Explore featured projects including PahadGrow, Maa Dunagiri Rental, and HealthNest.',
    },
    about: {
        path: '/about',
        title: 'About Himanshu Chandola — Product Designer',
        description: 'Learn about Himanshu Chandola — Product Designer & UI/UX Designer with a BCA from Dev Bhoomi Uttarakhand University (2023–2026), full-time experience at Pahadi Bhula Production, and internship at TransOrg Analytics.',
    },
    gallery: {
        path: '/projects',
        title: 'Projects — Himanshu Chandola Portfolio',
        description: 'Explore 6 featured projects by Himanshu Chandola: PahadGrow, Maa Dunagiri Rental, Jatrigo, Enno Dating, Money Code Quest, and HealthNest.',
    },
    studio: {
        path: '/studio',
        title: 'Design Studio & Case Studies — Himanshu Chandola',
        description: 'Explore Himanshu Chandola\'s product design thinking, UX breakdowns, design systems, and frontend execution.',
    },
    contact: {
        path: '/contact',
        title: 'Contact — Himanshu Chandola',
        description: 'Get in touch with Himanshu Chandola via LinkedIn, WhatsApp (+91 81711 82424), or Gmail.',
    },
};

// Map URL paths back to room IDs for deep linking (keep /gallery as alias for /projects)
const PATH_TO_ROOM = {
    '/': null,
    '/about': 'about',
    '/projects': 'gallery',
    '/gallery': 'gallery',
    '/studio': 'studio',
    '/contact': 'contact',
};

/**
 * Returns the room ID that the initial URL points to (for deep linking).
 * Call this once at app startup to determine if we need to auto-teleport.
 */
export function getInitialRoomFromUrl() {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    return PATH_TO_ROOM[path] !== undefined ? PATH_TO_ROOM[path] : null;
}

export function useDocumentMeta() {
    const { currentRoom, teleportTo, hasEntered, initialRoom, isTeleporting, teleportTarget } = useScene();
    const isHandlingPopState = useRef(false);
    const lastPushedRoom = useRef(undefined); // Track what we last pushed to avoid duplicates

    // Update document meta and URL when room changes
    useEffect(() => {
        // Preserve deep-linked URL (e.g. /projects or /gallery) through auto-enter and teleport
        const activeRoom = currentRoom ?? teleportTarget ?? (initialRoom && !hasEntered ? initialRoom : null);
        const roomKey = activeRoom === null ? 'null' : activeRoom;
        const meta = ROOM_META[roomKey] || ROOM_META['null'];

        // Update the page title
        document.title = meta.title;

        // Update meta description
        const descTag = document.querySelector('meta[name="description"]');
        if (descTag) {
            descTag.setAttribute('content', meta.description);
        }

        // Update OG meta tags
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', meta.title);

        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', meta.description);

        const origin = typeof window !== 'undefined' ? window.location.origin : 'https://himanshuchandola.com';
        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl) ogUrl.setAttribute('content', `${origin}${meta.path}`);

        // Update canonical link to ensure virtual routes are correctly indexable as separate pages
        const canonicalTag = document.querySelector('link[rel="canonical"]');
        if (canonicalTag) {
            canonicalTag.setAttribute('href', `${origin}${meta.path}`);
        }

        // Push to browser history (avoid clobbering deep-link path while entering)
        if (!isHandlingPopState.current && lastPushedRoom.current !== activeRoom) {
            if (lastPushedRoom.current === undefined) {
                window.history.replaceState({ room: activeRoom }, '', meta.path + window.location.search);
            } else if (!isTeleporting) {
                window.history.pushState({ room: activeRoom }, '', meta.path);
            }
            lastPushedRoom.current = activeRoom;
        }

        isHandlingPopState.current = false;
    }, [currentRoom, teleportTarget, hasEntered, initialRoom, isTeleporting]);

    // Handle browser back/forward buttons
    useEffect(() => {
        const handlePopState = (event) => {
            isHandlingPopState.current = true;
            const targetRoom = event.state?.room ?? null;
            lastPushedRoom.current = targetRoom;

            if (targetRoom === null) {
                // Going back to corridor — we don't teleport, just need to trigger exit
                // The SceneContext requestExit will handle the animation
                // For now, we update meta immediately
                const meta = ROOM_META['null'];
                document.title = meta.title;
            } else if (hasEntered) {
                // Teleport to the target room
                teleportTo(targetRoom);
            }
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, [teleportTo, hasEntered]);
}
