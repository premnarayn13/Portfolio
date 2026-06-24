import { useState } from 'react';
import { Layers, Monitor, Server, Database, Brain, Cloud, Terminal, Smartphone, ShieldCheck, Layout, Globe, Cpu, Network, Code, Zap } from 'lucide-react';

const techCategories = [
    { id: 'languages', name: 'Languages', icon: Code, color: '#f59e0b', skills: ['Java (Core)', 'Python', 'C', 'C++', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'] },
    { id: 'frontend', name: 'Frontend', icon: Monitor, color: '#06b6d4', skills: ['React', 'Tailwind CSS', 'Bootstrap'] },
    { id: 'backend', name: 'Backend', icon: Server, color: '#3b82f6', skills: ['FastAPI', 'Flask', 'Express.js', 'Spring Boot', 'JDBC', 'Servlets'] },
    { id: 'ai', name: 'AI & Data Science', icon: Brain, color: '#8b5cf6', skills: ['NLP', 'Transformers', 'LLMs', 'LangChain', 'Ollama', 'LLaMA', 'RAG', 'Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib', 'Seaborn', 'Plotly', 'SpaCy', 'BeautifulSoup'] },
    { id: 'databases', name: 'Databases', icon: Database, color: '#10b981', skills: ['MySQL', 'PostgreSQL', 'MongoDB'] },
    { id: 'cloud', name: 'Cloud & DevOps', icon: Cloud, color: '#f59e0b', skills: ['Git', 'GitHub', 'Google Drive API', 'MEGA Storage', 'Neon'] },
    { id: 'core', name: 'Core Concepts', icon: Cpu, color: '#ef4444', skills: ['DSA', 'OOP', 'DBMS', 'Web Scraping', 'DOM', 'Software Development', 'REST APIs', 'AI Applications', 'Machine Learning Fundamentals', 'RAG'] },
    { id: 'innovation', name: 'Innovation', icon: Terminal, color: '#f97316', skills: ['Smart Collision Prevention', 'Road Safety Intelligence', 'Research & Development'] },
];

export default function EngineeringDNA() {
    const [activeCategory, setActiveCategory] = useState(null);

    return (
        <section id="engineering-dna" className="section relative" style={{ zIndex: 5, overflow: 'hidden', padding: '100px 0' }}>
            <div className="container relative">
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--soft-azure)', color: 'var(--royal-blue)', padding: '6px 16px', borderRadius: '30px', fontWeight: 800, fontSize: '0.8rem', marginBottom: '1rem' }}>
                        <Zap size={14} /> THE ARSENAL
                    </div>
                    <h2 style={{ fontSize: '4rem', fontWeight: 900, marginBottom: '1.5rem', letterSpacing: '-2px' }}>
                        Engineering <span className="text-gradient">DNA</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', fontWeight: 500 }}>
                        A comprehensive matrix of technologies mastered through rigorous development, research, and institutional deployments.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '3rem',
                    width: '100%',
                    position: 'relative',
                    zIndex: 20
                }}>
                    {techCategories.map((cat, i) => (
                        <div
                            key={cat.id}
                            className="glass card-hover"
                            onMouseEnter={() => setActiveCategory(cat.id)}
                            onMouseLeave={() => setActiveCategory(null)}
                            style={{
                                padding: '2.5rem',
                                transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                                border: activeCategory === cat.id ? `2px solid ${cat.color}` : '1px solid #e2e8f0',
                                background: 'white',
                                boxShadow: activeCategory === cat.id ? `0 30px 60px rgba(0,0,0,0.1)` : '0 10px 30px rgba(0,0,0,0.02)',
                                transform: activeCategory === cat.id ? 'translateY(-10px)' : 'translateY(0)',
                                borderRadius: '24px'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '2rem' }}>
                                <div style={{ background: `${cat.color}15`, padding: '12px', borderRadius: '12px' }}>
                                    <cat.icon size={26} color={cat.color} />
                                </div>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--deep-blue)' }}>{cat.name}</h3>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {cat.skills.map((skill, si) => (
                                    <span key={si} style={{
                                        padding: '6px 12px',
                                        background: activeCategory === cat.id ? `${cat.color}10` : '#f8fafc',
                                        borderRadius: '8px',
                                        fontSize: '0.85rem',
                                        fontWeight: 600,
                                        color: activeCategory === cat.id ? cat.color : 'var(--text-muted)',
                                        border: `1px solid ${activeCategory === cat.id ? cat.color + '20' : '#e2e8f0'}`,
                                        transition: 'all 0.3s'
                                    }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
