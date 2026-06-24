import { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import AboutSection from './components/AboutSection';
import EngineeringDNA from './components/EngineeringDNA';
import ImpactDashboard from './components/ImpactDashboard';
import AchievementsHall from './components/AchievementsHall';
import CertificationVault from './components/CertificationVault';
import ProjectCommandCenter from './components/ProjectCommandCenter';
import ProductInnovationLab from './components/ProductInnovationLab';
import ResearchInterests from './components/ResearchInterests';
import ResearchPapers from './components/ResearchPapers';
import InternshipSection from './components/InternshipSection';
import LeadershipSection from './components/LeadershipSection';
import OpenSourceSection from './components/OpenSourceSection';
import CodingProfile from './components/CodingProfile';
import ContactHub from './components/ContactHub';
import premImage from './assets/PremImg.jpg';

function App() {
    const [mounted, setMounted] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);

        // Scroll Observer for reveals
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        };

        const observer = new IntersectionObserver(revealCallback, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        const revealElements = document.querySelectorAll('.reveal, .reveal-card');
        revealElements.forEach(el => observer.observe(el));

        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    return (
        <div style={{ minHeight: '100vh', width: '100%', overflowX: 'hidden', position: 'relative' }}>

            {/* 
        LAYER 0: FIXED WALL (Behind everything)
        This is the "static" open source section that stays fixed in the background.
      */}
            <div style={{
                position: 'fixed',
                top: 0, left: 0, width: '100vw', height: '100vh',
                zIndex: 1,
                background: '#f8fafc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                paddingTop: '60px', // Reduced to account for scaling
                pointerEvents: 'auto',
                overflow: 'hidden'
            }}>
                <div className="container" style={{
                    transform: 'scale(0.85)',
                    transformOrigin: 'center center',
                    transition: 'transform 0.5s ease'
                }}>
                    <OpenSourceSection />
                </div>
            </div>

            {/* 
        LAYER 1: SCROLLABLE FRONT LAYERS 
        These have higher z-index and solid backgrounds to cover the wall.
      */}

            {/* Wide Transparent Navbar */}
            <div style={{
                position: 'fixed',
                top: 0, left: 0, right: 0,
                zIndex: 1000,
                padding: '15px 5%',
                background: scrolled ? 'rgba(255, 255, 255, 0.85)' : 'rgba(255, 255, 255, 0.01)',
                backdropFilter: 'blur(20px)',
                borderBottom: scrolled ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(0,0,0,0.05)',
                boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.05)' : 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.3s ease'
            }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 950, margin: 0 }}>PREM<span style={{ color: 'var(--electric-blue)' }}>-ZONE</span></h2>
                <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    {[
                        { name: 'Internships', href: '#internships' },
                        { name: 'Certifications', href: '#certifications' },
                        { name: 'Hackathons', href: '#achievements' },
                        { name: 'Projects', href: '#work' },
                        { name: 'Coding', href: '#coding-profile' },
                        { name: 'Research', href: '#research' },
                        { name: 'Labs', href: '#labs' },
                        { name: 'Knowledge', href: '#dna' }
                    ].map(item => (
                        <a key={item.name} href={item.href} style={{ textDecoration: 'none', color: 'var(--deep-blue)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8 }}
                            onMouseEnter={e => e.currentTarget.style.opacity = 1}
                            onMouseLeave={e => e.currentTarget.style.opacity = 0.8}>
                            {item.name}
                        </a>
                    ))}
                    <a href="#contact" className="magnetic-btn" style={{ textDecoration: 'none', padding: '8px 20px', fontSize: '0.75rem', borderRadius: '30px', marginLeft: '1rem', color: 'white' }}>Contact</a>
                </nav>
            </div>

            <div style={{ position: 'relative', zIndex: 10, background: 'white' }}>
                <section style={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'white'
                }}>
                    {/* Expanded Background Image Layer */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        bottom: 0,
                        width: '70%', // Expanded to cover more area
                        zIndex: 1
                    }}>
                        <div style={{
                            position: 'relative',
                            width: '100%',
                            height: '100%'
                        }}>
                            <img
                                src={premImage}
                                alt="Prem Narayn"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    objectPosition: 'right bottom',
                                    transition: 'all 0.8s ease',
                                    filter: 'contrast(1.2)'
                                }}
                            />
                            {/* The "Blur and White Shaded" Transition - Extremely narrow to hide only the joining edge */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: -1,
                                bottom: 0,
                                width: '100%',
                                background: 'linear-gradient(to right, white 0%, rgba(255,255,255,1) 5%, rgba(255,255,255,0) 15%)',
                                zIndex: 2
                            }} />
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                bottom: 0,
                                width: '250px',
                                backdropFilter: 'blur(40px)',
                                WebkitBackdropFilter: 'blur(40px)',
                                zIndex: 1
                            }} />
                        </div>
                    </div>

                    <div className="container" style={{
                        position: 'relative',
                        zIndex: 10,
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        alignItems: 'center'
                    }}>
                        <div style={{ maxWidth: '650px' }}>
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '10px',
                                background: 'var(--soft-azure)',
                                color: 'var(--royal-blue)',
                                padding: '8px 16px',
                                borderRadius: '30px',
                                fontWeight: 800,
                                fontSize: '0.75rem',
                                marginBottom: '2rem',
                                boxShadow: '0 4px 15px rgba(37, 99, 235, 0.1)'
                            }}>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--royal-blue)', animation: 'pulse 1.5s infinite' }}></span>
                                AVAILABLE FOR INNOVATION
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--royal-blue)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>
                                Passionate on Software Developing
                            </div>
                            <h1 style={{
                                fontSize: 'clamp(3rem, 7vw, 5.5rem)',
                                fontWeight: 950,
                                letterSpacing: '-4px',
                                lineHeight: 0.95,
                                marginBottom: '1.5rem',
                                color: 'var(--deep-blue)'
                            }}>
                                PREM <br /> <span className="text-gradient">NARAYN</span> <br /> N L
                            </h1>
                            <p style={{
                                fontSize: '1.2rem',
                                color: 'var(--text-muted)',
                                maxWidth: '520px',
                                fontWeight: 500,
                                lineHeight: 1.6,
                                marginBottom: '3rem'
                            }}>
                                A Passionate Software Developer dedicated to building intelligent systems that solve real-world complexities through elegant code and research-driven innovation.
                            </p>
                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <a href="#contact" className="magnetic-btn" style={{ padding: '16px 36px', fontSize: '1rem', borderRadius: '40px' }}>
                                    Start a Project
                                    <ArrowRight size={18} />
                                </a>
                                <a href="#work" className="magnetic-btn-outline" style={{ padding: '16px 36px', fontSize: '1rem', textDecoration: 'none', borderRadius: '40px', fontWeight: 700 }}>
                                    View Works
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
                <AboutSection />
                <ImpactDashboard />
                <ProjectCommandCenter />
                <ProductInnovationLab />
                <InternshipSection />
                <LeadershipSection />
            </div>

            {/* THE VIEWPORT GAP: Where we see the background wall */}
            <div style={{ height: '100vh', background: 'transparent', pointerEvents: 'none', position: 'relative', zIndex: 2 }}></div>

            <div style={{ position: 'relative', zIndex: 10, background: '#0a192f', color: 'white' }}>
                <CodingProfile />
                <ResearchInterests />
                <ResearchPapers />
                <AchievementsHall />
                <CertificationVault />
                <ContactHub />
            </div>

        </div>
    );
}

export default App;
