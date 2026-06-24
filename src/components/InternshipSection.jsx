import { Briefcase, Calendar, MapPin, ChevronRight, Zap, CheckCircle2 } from 'lucide-react';

const internships = [
    {
        company: "Better Tomorrow",
        role: "MERN Stack Intern",
        date: "Jul 2024",
        location: "Offline | Sri Eshwar Campus",
        duration: "15 Days",
        borderColor: "#f59e0b",
        bgColor: "rgba(245, 158, 11, 0.03)",
        highlights: [
            "Specialized Expert Training",
            "Product-Level Development",
            "Institution Deployment Exposure",
            "Hands-On Deployment (AWS)"
        ],
        tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind', 'GitHub Actions', 'AWS']
    },
    {
        company: "Infosys Springboard",
        role: "Virtual Internship 7.0",
        date: "Winter 2024",
        location: "Remote",
        duration: "3 Months",
        borderColor: "#3b82f6",
        bgColor: "rgba(59, 130, 246, 0.03)",
        highlights: [
            "Java Technologies",
            "Scalable Architectures",
            "Industry Standards",
            "Workflow Optimization"
        ],
        tech: ['Java', 'Spring Boot', 'MySQL', 'Standard APIs']
    }
];

export default function InternshipSection() {
    return (
        <section id="internships" className="section relative" style={{ padding: '100px 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--soft-azure)', color: 'var(--royal-blue)', padding: '6px 16px', borderRadius: '30px', fontWeight: 800, fontSize: '0.8rem', marginBottom: '1rem' }}>
                        <Zap size={14} /> FIELD EXPERIENCE
                    </div>
                    <h2 style={{ fontSize: '4rem', fontWeight: 900, marginBottom: '1.5rem', letterSpacing: '-2px' }}>
                        Professional <span className="text-gradient">Internships</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', fontWeight: 500 }}>
                        Bridging academic theory with real-world product engineering and institutional deployments.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '3rem' }}>
                    {internships.map((intern, i) => (
                        <div key={i} className={`glass card-tilt reveal ${i === 0 ? 'fade-left' : 'fade-right'}`} style={{
                            padding: '3.5rem',
                            transition: 'all 0.5s ease',
                            background: 'white',
                            borderTop: `6px solid ${intern.borderColor}`,
                            borderRadius: '32px',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.06)'
                        }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-15px)';
                                e.currentTarget.style.boxShadow = `0 40px 80px rgba(0,0,0,0.08)`;
                                e.currentTarget.style.background = intern.bgColor;
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.background = 'white';
                            }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: intern.borderColor, fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.5rem', letterSpacing: '1px' }}>
                                        <Briefcase size={20} /> {intern.company}
                                    </div>
                                    <h3 style={{ fontSize: '2.4rem', fontWeight: 950, color: 'var(--deep-blue)', lineHeight: 1.1 }}>{intern.role}</h3>
                                </div>
                                <div style={{ background: '#f1f5f9', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: intern.borderColor }}>
                                    <ChevronRight size={28} />
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-muted)' }}><Calendar size={18} /> {intern.date}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-muted)' }}><MapPin size={18} /> {intern.location}</span>
                            </div>

                            <div style={{ marginBottom: '3rem' }}>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--deep-blue)', marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Key Highlights</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    {intern.highlights.map(h => (
                                        <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, color: 'var(--text-main)', fontSize: '0.95rem' }}>
                                            <CheckCircle2 size={16} color={intern.borderColor} /> {h}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {intern.tech.map(t => (
                                    <span key={t} style={{ padding: '6px 14px', background: 'white', border: `1px solid ${intern.borderColor}30`, borderRadius: '30px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{t}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                @keyframes ariseFromLeft {
                    from { opacity: 0; transform: translateX(-100px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes ariseFromRight {
                    from { opacity: 0; transform: translateX(100px); }
                    to { opacity: 1; transform: translateX(0); }
                }
            `}</style>
        </section>
    );
}
