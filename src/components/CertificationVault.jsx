import { useState, useRef } from 'react';
import { Award, ShieldCheck, CheckCircle2, ExternalLink, ChevronRight, ChevronLeft } from 'lucide-react';

const certs = [
    { title: 'Full Stack Web Development Bootcamp', issuer: 'Better Tomorrow', category: 'Web Dev', color: '#8b5cf6' },
    { title: 'Java Oracle Certification', issuer: 'Oracle', category: 'Java', color: '#10b981' },
    { title: 'Python For Data Science', issuer: 'Udemy', category: 'Data Science', color: '#f59e0b' },
    { title: 'DSA Using C & C++', issuer: 'Udemy', category: 'DSA', color: '#ef4444' },
    { title: 'Java SoloLearn Certification', issuer: 'SoloLearn', category: 'Java', color: '#06b6d4' },
    { title: 'Java Bootcamp Zero to Hero', issuer: 'Udemy', category: 'Java', color: '#ec4899' },
    { title: 'Infosys Springboard Internship 7.0', issuer: 'Infosys', category: 'Internship', color: '#0ea5e9' },
    { title: 'IBM SkillBuild: Generative AI', issuer: 'IBM', category: 'AI', color: '#3b82f6' },
];

export default function CertificationVault() {
    const [index, setIndex] = useState(0);
    const containerRef = useRef(null);

    const nextCert = () => {
        setIndex((prev) => (prev + 1) % certs.length);
    };

    const prevCert = () => {
        setIndex((prev) => (prev - 1 + certs.length) % certs.length);
    };

    return (
        <section id="certifications" className="section relative" style={{ background: '#0a192f', color: 'white', overflow: 'hidden', padding: '120px 0' }}>
            <div className="container relative" style={{ zIndex: 10 }}>
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <h2 style={{ fontSize: '4rem', fontWeight: 950, marginBottom: '1rem', color: 'white', letterSpacing: '-3px' }}>
                        Professional <span style={{ color: 'var(--cyan-glow)' }}>Vault</span>
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
                        A verified collection of global certifications validating my technical command.
                    </p>
                </div>

                <div style={{ position: 'relative', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
                    {/* Navigation Arrows at Edges */}
                    <button
                        onClick={prevCert}
                        style={{
                            position: 'absolute', left: '-60px', top: '50%', transform: 'translateY(-50%)',
                            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                            color: 'white', width: '50px', height: '50px', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', transition: 'all 0.3s', zIndex: 50
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        onClick={nextCert}
                        style={{
                            position: 'absolute', right: '-60px', top: '50%', transform: 'translateY(-50%)',
                            background: 'var(--cyan-glow)', border: 'none',
                            color: 'var(--deep-blue)', width: '50px', height: '50px', borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            cursor: 'pointer', transition: 'all 0.3s', zIndex: 50,
                            boxShadow: '0 0 20px rgba(100, 255, 218, 0.3)'
                        }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'omega(-50%) scale(1)'}>
                        <ChevronRight size={24} />
                    </button>

                    {/* Masked/Blurred Container */}
                    <div style={{ position: 'relative', overflow: 'hidden', padding: '20px 0' }}>
                        {/* Blur Edges */}
                        <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '100px', background: 'linear-gradient(to right, #0a192f 0%, transparent 100%)', zIndex: 2, pointerEvents: 'none' }} />
                        <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '100px', background: 'linear-gradient(to left, #0a192f 0%, transparent 100%)', zIndex: 2, pointerEvents: 'none' }} />

                        <div style={{
                            display: 'flex',
                            gap: '1.5rem',
                            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                            transform: `translateX(calc(-${index * 324}px + 0px))`,
                            width: 'max-content',
                            padding: '0 50px'
                        }}>
                            {certs.map((cert, i) => (
                                <div key={i} style={{
                                    width: '300px',
                                    minWidth: '300px',
                                    height: '420px',
                                    background: 'rgba(255, 255, 255, 0.08)', // Increased opacity for visibility
                                    backdropFilter: 'blur(30px)',
                                    border: `1px solid ${cert.color}60`, // Higher border contrast
                                    borderTop: `4px solid ${cert.color}`,
                                    borderRadius: '24px',
                                    padding: '2rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    position: 'relative',
                                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                    cursor: 'pointer',
                                    overflow: 'hidden'
                                }}
                                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)'; e.currentTarget.style.borderColor = cert.color; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.borderColor = `${cert.color}60`; }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                        <div style={{ alignSelf: 'flex-start', background: `${cert.color}25`, color: cert.color, padding: '6px 14px', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>
                                            {cert.category}
                                        </div>
                                        <CheckCircle2 size={18} color={cert.color} style={{ opacity: 0.8 }} />
                                    </div>

                                    <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '1.5rem' }}>
                                        <Award size={80} color={cert.color} style={{ opacity: 0.9 }} />
                                    </div>

                                    <div style={{ marginTop: 'auto' }}>
                                        <h3 style={{ fontSize: '1.1rem', lineHeight: 1.4, fontWeight: 900, marginBottom: '0.8rem', color: 'white', minHeight: '3.1rem' }}>{cert.title}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.5)', marginBottom: '1.5rem' }}>
                                            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>ISSUER:</span>
                                            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'white' }}>{cert.issuer}</div>
                                        </div>
                                        <button className="magnetic-btn-outline" style={{
                                            width: '100%',
                                            padding: '12px',
                                            fontSize: '0.8rem',
                                            borderColor: `${cert.color}40`,
                                            color: 'white',
                                            borderRadius: '12px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: 'transparent',
                                            fontWeight: 700,
                                            cursor: 'pointer'
                                        }}>
                                            View Certificate <ExternalLink size={14} style={{ marginLeft: '6px' }} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
