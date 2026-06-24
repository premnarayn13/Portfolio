import { Trophy, ChevronRight } from 'lucide-react';

const hackathons = [
    { event: "Global AI Hack 2025", theme: "AI for Climate", placement: "Winner", tech: "FastAPI, React, GenAI", impact: "Built ocean forecasting platform" },
    { event: "TechNova Innovation", theme: "Fintech ML", placement: "Winner", tech: "Python, Next.js, LLM", impact: "Automated report generation" },
    { event: "Build for India", theme: "Healthcare Automation", placement: "Winner", tech: "React, RAG, Supabase", impact: "Medical data parsing system" },
];

export default function HackathonArena() {
    return (
        <section id="hackathons" className="section relative" style={{ background: '#f8fafc' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem' }}>
                        The Arena: <span className="text-gradient">Hackathons</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                        Thriving under pressure. Dominating the competitive development landscape.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                    {hackathons.map((hack, i) => (
                        <div key={i} className="glass" style={{
                            padding: '2.5rem',
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer',
                            background: 'white'
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.borderColor = 'var(--cyan-glow)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.05)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            <div style={{ position: 'absolute', right: '-50px', top: '-50px', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%)', filter: 'blur(20px)' }}></div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                <h4 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--deep-blue)' }}>{hack.event}</h4>
                                <div style={{ background: 'linear-gradient(90deg, #f59e0b, #ef4444)', padding: '6px 14px', borderRadius: '30px', color: 'white', fontSize: '0.8rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <Trophy size={16} /> {hack.placement}
                                </div>
                            </div>

                            <p style={{ color: 'var(--electric-blue)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '1rem', letterSpacing: '1px', textTransform: 'uppercase' }}>THEME: {hack.theme}</p>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem', lineHeight: 1.6 }}>{hack.impact}</p>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1.5rem' }}>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>{hack.tech}</span>
                                <ChevronRight size={20} color="var(--electric-blue)" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
