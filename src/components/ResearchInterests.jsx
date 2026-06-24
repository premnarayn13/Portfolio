import { useState } from 'react';
import { Brain, Server, ShieldCheck, Cpu, Globe, Zap, Search, Activity, Microscope, Monitor, Database, Cloud, Code } from 'lucide-react';

const techStack = [
    {
        id: 'ai-ds',
        title: 'AI & Data Science',
        desc: 'Generative AI, LLMs, and RAG architectures.',
        details: 'Advanced proficiency in building intelligent systems using NLP, Transformers, and Multi-Agent frameworks. Expertise in LangChain, RAG, and prompt engineering.',
        icon: Brain,
        color: '#8b5cf6',
        tags: ['NLP', 'Transformers', 'LLMs', 'LangChain', 'RAG', 'Agentic AI']
    },
    {
        id: 'frontend',
        title: 'Frontend Development',
        desc: 'Modern, high-performance user interfaces.',
        details: 'Specialized in building reactive and fluid web applications using React, Next.js, and Vite with a strong focus on minimalist and premium design aesthetics.',
        icon: Monitor,
        color: '#06b6d4',
        tags: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion']
    },
    {
        id: 'backend',
        title: 'Backend Engineering',
        desc: 'Scalable APIs and robust microservices.',
        details: 'Architecting high-concurrency systems using FastAPI, Node.js, and Spring Boot. Deep understanding of RESTful patterns, JWT security, and microservices.',
        icon: Server,
        color: '#3b82f6',
        tags: ['FastAPI', 'Node.js', 'Express', 'Spring Boot', 'JWT', 'Microservices']
    },
    {
        id: 'cloud',
        title: 'Cloud & DevOps',
        desc: 'Continuous delivery and cloud infrastructure.',
        details: 'Streamlining development cycles through CI/CD pipelines (GitHub Actions) and deploying resilient infrastructure on AWS and Google Cloud Platform.',
        icon: Cloud,
        color: '#f59e0b',
        tags: ['AWS', 'GCP', 'GitHub Actions', 'CI/CD', 'Git', 'Vercel']
    },
    {
        id: 'databases',
        title: 'Databases',
        desc: 'Efficient data storage and management.',
        details: 'Designing optimized schemas for SQL and NoSQL environments. Expertise in PostgreSQL, MongoDB, and modern serverless options like Neon and Supabase.',
        icon: Database,
        color: '#10b981',
        tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Neon', 'Redis']
    },
    {
        id: 'core',
        title: 'Core Computing',
        desc: 'Foundational concepts and algorithms.',
        details: 'Solid grounding in Data Structures, OS internals, DBMS, and Object Oriented Programming to solve complex engineering bottlenecks efficiently.',
        icon: Cpu,
        color: '#ef4444',
        tags: ['DSA', 'OS', 'DBMS', 'OOP', 'System Design']
    }
];

export default function ResearchInterests() {
    const [selected, setSelected] = useState(techStack[0]);

    return (
        <section id="research" className="section relative" style={{ background: '#ffffff', padding: '100px 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--soft-azure)', color: 'var(--royal-blue)', padding: '6px 16px', borderRadius: '30px', fontWeight: 800, fontSize: '0.8rem', marginBottom: '1rem' }}>
                        <Code size={14} /> TECHNICAL ARSENAL
                    </div>
                    <h2 style={{ fontSize: '4rem', fontWeight: 950, marginBottom: '1.5rem', letterSpacing: '-px' }}>
                        Stack <span className="text-gradient">Horizon</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '750px', margin: '0 auto', fontWeight: 500 }}>
                        A comprehensive matrix of technical domains mastered through rigorous engineering and real-world deployment.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.4fr)', gap: '4rem', alignItems: 'stretch' }}>

                    {/* Selectable Sidebar List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                        {techStack.map((area) => (
                            <div
                                key={area.id}
                                onClick={() => setSelected(area)}
                                style={{
                                    padding: '1.5rem 2rem',
                                    background: selected.id === area.id ? 'var(--soft-azure)' : 'white',
                                    borderRadius: '24px',
                                    border: `1px solid ${selected.id === area.id ? 'var(--royal-blue)20' : '#f1f5f9'}`,
                                    cursor: 'pointer',
                                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1.5rem',
                                    boxShadow: selected.id === area.id ? '0 10px 30px rgba(0,0,0,0.05)' : 'none'
                                }}
                                onMouseEnter={e => {
                                    if (selected.id !== area.id) e.currentTarget.style.background = '#f8fafc';
                                }}
                                onMouseLeave={e => {
                                    if (selected.id !== area.id) e.currentTarget.style.background = 'white';
                                }}
                            >
                                <div style={{
                                    background: selected.id === area.id ? 'var(--royal-blue)' : '#f1f5f9',
                                    width: '45px',
                                    height: '45px',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    color: selected.id === area.id ? 'white' : 'var(--text-muted)',
                                    transition: 'all 0.4s',
                                    minWidth: '45px'
                                }}>
                                    <area.icon size={22} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--deep-blue)', marginBottom: '4px' }}>{area.title}</h4>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>{area.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Dynamic Spotlight Display */}
                    <div className="glass-panel" style={{
                        padding: '4rem',
                        background: 'white',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div key={selected.id} style={{ animation: 'fadeUp 0.6s ease-out' }}>
                            <div style={{ background: `${selected.color}15`, width: '80px', height: '80px', borderRadius: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: selected.color, marginBottom: '2.5rem' }}>
                                <selected.icon size={40} />
                            </div>
                            <h3 style={{ fontSize: '3rem', fontWeight: 950, color: 'var(--deep-blue)', lineHeight: 1.1, marginBottom: '2rem' }}>{selected.title}</h3>
                            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '3rem', fontWeight: 500 }}>
                                {selected.details}
                            </p>
                            <h5 style={{ fontSize: '0.8rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Key Technologies</h5>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                {selected.tags.map(tag => (
                                    <span key={tag} style={{ padding: '10px 22px', background: `${selected.color}08`, borderRadius: '30px', fontWeight: 800, fontSize: '0.9rem', border: `1px solid ${selected.color}20`, color: selected.color }}>{tag}</span>
                                ))}
                            </div>
                        </div>

                        {/* Background Decorative Icon */}
                        <div style={{ position: 'absolute', bottom: '-50px', right: '-50px', color: selected.color, opacity: 0.05, transform: 'rotate(-15deg)' }}>
                            <selected.icon size={250} />
                        </div>
                    </div>

                </div>
            </div>

            <style jsx>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    );
}
