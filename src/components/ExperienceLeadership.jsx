import { Mic, Users, Trophy, ChevronRight } from 'lucide-react';

const hackathons = [
    { event: "Global AI Hack 2025", theme: "AI for Climate", placement: "Winner", tech: "FastAPI, React, GenAI", impact: "Built ocean forecasting platform" },
    { event: "TechNova Innovation", theme: "Fintech ML", placement: "Winner", tech: "Python, Next.js, LLM", impact: "Automated report generation" },
    { event: "Build for India", theme: "Healthcare Automation", placement: "Winner", tech: "React, RAG, Supabase", impact: "Medical data parsing system" },
];

export default function ExperienceLeadership() {
    return (
        <section id="leadership" className="section relative">
            <div className="container">

                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>
                        Leadership & <span className="text-gradient">Hackathon Universe</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                        Mentoring the next generation and dominating the competitive landscape.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(400px, 1.5fr)', gap: '4rem' }}>

                    {/* Left: Mentorship Timeline */}
                    <div className="glass-panel" style={{ padding: '3rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
                            <Mic size={32} color="var(--royal-blue)" />
                            <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>Mentorship</h3>
                        </div>

                        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                            <div style={{ position: 'absolute', top: 0, bottom: 0, left: '7px', width: '2px', background: 'var(--bg-secondary)' }}></div>

                            {/* Timeline Item */}
                            <div style={{ position: 'relative', marginBottom: '3rem' }}>
                                <div style={{ position: 'absolute', left: '-2rem', top: '5px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--cyan-glow)', border: '4px solid white', boxShadow: '0 0 10px var(--cyan-glow)' }}></div>
                                <h4 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>COE Data Science Session</h4>
                                <span style={{ fontSize: '0.9rem', color: 'var(--royal-blue)', fontWeight: 600, display: 'block', marginBottom: '1rem' }}>Lead Mentor / Speaker</span>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>
                                    Led an intensive roadmap session for junior engineers. Covered data analytics, KPI projects, visualization, and core data handling techniques.
                                </p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {['Roadmap Planning', 'Analytics', 'Visualization'].map(tag => (
                                        <span key={tag} style={{ fontSize: '0.8rem', background: 'rgba(0,0,0,0.04)', padding: '4px 10px', borderRadius: '4px' }}>{tag}</span>
                                    ))}
                                </div>
                            </div>

                            <div style={{ position: 'relative' }}>
                                <div style={{ position: 'absolute', left: '-2rem', top: '5px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--electric-blue)', border: '4px solid white' }}></div>
                                <h4 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem' }}>Technical Contributions</h4>
                                <span style={{ fontSize: '0.9rem', color: 'var(--royal-blue)', fontWeight: 600, display: 'block', marginBottom: '1rem' }}>Core Team Member</span>
                                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Organizing events, driving innovation labs, and facilitating hands-on coding sessions for the academic community.</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Hackathon Cosmos Grid */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <h3 style={{ fontSize: '2rem', fontWeight: 800, paddingLeft: '1rem', borderLeft: '4px solid var(--electric-blue)' }}>The Arena (Hackathons)</h3>

                        {hackathons.map((hack, i) => (
                            <div key={i} className="glass" style={{
                                padding: '2rem',
                                position: 'relative',
                                overflow: 'hidden',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.borderColor = 'var(--cyan-glow)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}
                            >
                                {/* Background Glow */}
                                <div style={{ position: 'absolute', right: '-50px', top: '-50px', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%)', filter: 'blur(20px)' }}></div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                    <h4 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{hack.event}</h4>
                                    <div style={{ background: 'linear-gradient(90deg, #f59e0b, #ef4444)', padding: '4px 12px', borderRadius: '30px', color: 'white', fontSize: '0.8rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Trophy size={14} /> {hack.placement}
                                    </div>
                                </div>

                                <p style={{ color: 'var(--royal-blue)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1rem' }}>THEME: {hack.theme}</p>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{hack.impact}</p>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1rem' }}>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>{hack.tech}</span>
                                    <ChevronRight size={20} color="var(--electric-blue)" />
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    );
}
