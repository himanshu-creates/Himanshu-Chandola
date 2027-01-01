import { projects } from '../../projects';
import { useScene } from '../../context/SceneContext';
import { useStudioContent, useAwards } from '../../hooks/useSanityData';
import '../../styles/ScreenReaderOverlay.scss';

/**
 * ScreenReaderOverlay — A7 Accessibility
 * 
 * Invisible HTML layer providing screen reader access to 3D canvas content.
 * Contains buttons/links matching interactive 3D elements (doors, rooms).
 * Visually hidden via .sr-only but fully accessible to assistive tech.
 */
const ScreenReaderOverlay = () => {
    const { hasEntered, isInRoom, currentRoom, teleportTo, requestExit } = useScene();
    
    // Pobieranie danych do wygenerowania niewidocznego HTML-a dla SEO / robotów

    const studio = useStudioContent();
    const awards = useAwards();

    return (
        <div className="sr-overlay" role="complementary" aria-label="Accessible navigation for 3D portfolio">
            {/* Skip to content link */}
            <a href="#sr-main-nav" className="sr-only sr-focusable">
                Skip to accessible navigation
            </a>

            {/* Main accessible navigation */}
            <nav id="sr-main-nav" className="sr-only" aria-label="Portfolio rooms">
                <h1>Himanshu Chandola — Product Designer | UI/UX Designer Portfolio</h1>
                <h2>Portfolio Navigation</h2>

                {!hasEntered && (
                    <p>Welcome to Himanshu Chandola's interactive 3D portfolio. Click or press Enter on the doors to enter.</p>
                )}

                {hasEntered && !isInRoom && (
                    <>
                        <p>You are in the corridor. Choose a room to explore:</p>
                        <ul>
                            <li>
                                <button onClick={() => teleportTo('about')} type="button">
                                    About — My journey, education (BCA Full Stack), and skills
                                </button>
                            </li>
                            <li>
                                <button onClick={() => teleportTo('gallery')} type="button">
                                    Projects — {projects.length} Featured Projects (including PahadGrow, Maa Dunagiri Rental &amp; HealthNest)
                                </button>
                            </li>
                            <li>
                                <button onClick={() => teleportTo('contact')} type="button">
                                    Contact — Connect via LinkedIn, WhatsApp, or Gmail
                                </button>
                            </li>
                            <li>
                                <button onClick={() => teleportTo('studio')} type="button">
                                    Beyond Design — Personal interests, hobbies, and life outside design
                                </button>
                            </li>
                        </ul>
                    </>
                )}

                {hasEntered && isInRoom && (
                    <>
                        <p>
                            You are in the {currentRoom === 'about' ? 'About' :
                                currentRoom === 'gallery' ? 'Projects' :
                                    currentRoom === 'contact' ? 'Contact' :
                                        currentRoom === 'studio' ? 'Studio' : currentRoom} room.
                        </p>
                        <button onClick={requestExit} type="button">
                            Go back to corridor
                        </button>

                        {/* Room-specific content descriptions */}
                        {currentRoom === 'about' && (
                            <div aria-label="About room content">
                                <h3>About Himanshu Chandola</h3>
                                <p>Hi, I'm Himanshu, a Product and UI/UX Designer with a background in full-stack development (BCA, Dev Bhoomi Uttarakhand University, 2023–2026). Full-time UI/UX &amp; Product Designer at Pahadi Bhula Production (15 Jan 2026 – 25 Dec 2026) and former Junior Product Designer Intern at TransOrg Analytics (15 Jul 2025 – 5 Jan 2026).</p>
                                
                                {awards && (
                                    <section>
                                        <h4>Featured Work &amp; Resume</h4>
                                        <p><a href="/resume.pdf" download="Himanshu-Chandola-Resume.pdf">Download Himanshu Chandola's Resume (PDF)</a></p>
                                        <ul>
                                            {awards.sotd && awards.sotd.items && awards.sotd.items.map((a, i) => (
                                                <li key={i}>{a.label} - {a.date} {a.url && <a href={a.url} target="_blank" rel="noopener noreferrer">View</a>}</li>
                                            ))}
                                            {awards.sotm && awards.sotm.items && awards.sotm.items.map((a, i) => (
                                                <li key={i}>{a.label} - {a.date} {a.url && <a href={a.url} target="_blank" rel="noopener noreferrer">View</a>}</li>
                                            ))}
                                            {awards.other && awards.other.items && awards.other.items.map((a, i) => (
                                                <li key={i}>{a.label} - {a.date} {a.url && <a href={a.url} target="_blank" rel="noopener noreferrer">View</a>}</li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                            </div>
                        )}
                        {currentRoom === 'gallery' && (
                            <div aria-label="Projects room content">
                                <h3>Product Design Projects</h3>
                                <p>Explore {projects.length} projects, including two case studies, three Figma designs and a published app.</p>
                                
                                {projects && projects.length > 0 && (
                                    <ul>
                                        {projects.map((p, i) => (
                                            <li key={i}>
                                                <h4>{p.title}</h4>
                                                <p>{p.description}</p>
                                                {p.caseStudyUrl && <p><a href={p.caseStudyUrl} target="_blank" rel="noopener noreferrer">View {p.title} Case Study</a></p>}
                                                {p.url && <p><a href={p.url} target="_blank" rel="noopener noreferrer">{p.title} — {p.action || 'Live website'}</a></p>}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}
                        {currentRoom === 'contact' && (
                            <div aria-label="Contact room content">
                                <h3>Contact Himanshu Chandola</h3>
                                <p>Connect with me on my 3 primary communication channels:</p>
                                <ul>
                                    <li><a href="https://www.linkedin.com/in/himanshu-chandola-1b80a3292/" target="_blank" rel="noopener noreferrer">LinkedIn — Connect professionally</a></li>
                                    <li><a href="https://wa.me/918171182424" target="_blank" rel="noopener noreferrer">WhatsApp — Let's talk (+91 81711 82424)</a></li>
                                    <li><a href="mailto:himanshuchandola61@gmail.com">Gmail — Send an email (himanshuchandola61@gmail.com)</a></li>
                                </ul>
                            </div>
                        )}
                        {currentRoom === 'studio' && (
                            <div aria-label="Studio room content">
                                <h3>Beyond Design</h3>
                                <p>Personal interests, hobbies, and passions outside of design.</p>

                                {studio && studio.length > 0 && (
                                    <ul>
                                        {studio.map((s, i) => (
                                            <li key={i}>
                                                <h4>{s.title}</h4>
                                                <p>{s.description}</p>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}

                        {/* Quick navigation to other rooms */}
                        <h3>Quick Navigation</h3>
                        <ul>
                            {currentRoom !== 'about' && (
                                <li><button onClick={() => teleportTo('about')} type="button">Go to About</button></li>
                            )}
                            {currentRoom !== 'gallery' && (
                                <li><button onClick={() => teleportTo('gallery')} type="button">Go to Projects</button></li>
                            )}
                            {currentRoom !== 'contact' && (
                                <li><button onClick={() => teleportTo('contact')} type="button">Go to Contact</button></li>
                            )}
                            {currentRoom !== 'studio' && (
                                <li><button onClick={() => teleportTo('studio')} type="button">Go to Studio</button></li>
                            )}
                        </ul>
                    </>
                )}
            </nav>

            {/* Live region for state changes */}
            <div aria-live="polite" aria-atomic="true" className="sr-only">
                {isInRoom && `Entered ${currentRoom} room`}
            </div>
        </div>
    );
};

export default ScreenReaderOverlay;
