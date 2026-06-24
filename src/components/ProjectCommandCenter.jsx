import { useState } from 'react';
import { ArrowUpRight, GitBranch, Code, FileText, Globe, ShoppingCart, Activity, ShieldPlus, Database, Search } from 'lucide-react';

const projects = [
    {
        id: 'docmatrix',
        category: 'AI PRODUCTS',
        title: 'DocMatrix',
        tagline: 'AI Smart Document Management System',
        desc: 'Enterprise-grade intelligent document platform with AI understanding, voice interaction, and multi-cloud (Drive/MEGA) integration.',
        metrics: { storage: 'Multi-Cloud', accuracy: '95%', agents: 'Multi-Agent' },
        tags: ['React', 'FastAPI', 'PostgreSQL', 'Neon', 'Google Drive API', 'RAG'],
        icon: FileText,
        github: 'https://github.com/premnarayn13/SDMS'
    },
    {
        id: 'legalai',
        category: 'AI PRODUCTS',
        title: 'Legal Query AI',
        tagline: 'Legal Intelligence Platform',
        desc: 'Smart Legal AI capable of converting complex legal scenarios into structured insights with 90% precision.',
        metrics: { precision: '90%', model: 'LLaMA/Ollama', retrieval: 'RAG' },
        tags: ['FastAPI', 'LangChain', 'Transformers', 'Ollama', 'RAG'],
        icon: Scale,
        link: 'https://drive.google.com/file/d/1TU1MBdvnDPN6GPI5mcM1OnkmWmjlNktN/view'
    },
    {
        id: 'floatchat',
        category: 'CLIMATE & OCEAN',
        title: 'FloatChat',
        tagline: 'Ocean Intelligence Platform',
        desc: 'AI-based Ocean Intelligence providing role-specific actionable insights through climate and marine data analysis.',
        metrics: { domain: 'OceanTech', analysis: 'Predictive', insights: 'Role-Based' },
        tags: ['React', 'NLP', 'Scikit-Learn', 'LLMs', 'Environmental Analytics'],
        icon: Globe,
        link: 'https://float-chat-1.vercel.app/dashboard'
    },
    {
        id: 'taskrise',
        category: 'ENTERPRISE',
        title: 'Task Rise',
        tagline: 'Institutional Task Management',
        desc: 'Production-ready platform for assigning, monitoring, and collaborating on institutional workflows.',
        metrics: { status: 'Deployed', type: 'Institution-Ready', tech: 'Full Stack' },
        tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS'],
        icon: Activity
    },
    {
        id: 'wshg',
        category: 'ENTERPRISE',
        title: 'WSHG E-Commerce',
        tagline: 'Self Help Group Platform',
        desc: 'Digital empowerment and market accessibility platform for women self-help groups with order tracking.',
        metrics: { impact: 'Social', type: 'E-Com', focus: 'Empowerment' },
        tags: ['React', 'Node.js', 'Digital Empowerment', 'Marketplace'],
        icon: ShoppingCart,
        github: 'https://github.com/premnarayn13/WomenSelfHelpGroup-based_Ecom-Platform'
    },
    {
        id: 'hms',
        category: 'JAVA ENTERPRISE',
        title: 'Hospital Management',
        tagline: 'Healthcare Automation System',
        desc: 'Comprehensive patient management, appointment scheduling, and billing platform for healthcare administration.',
        metrics: { platform: 'Java', architecture: 'OOP', db: 'MySQL' },
        tags: ['Core Java', 'Spring Boot', 'Servlets', 'JDBC', 'MySQL'],
        icon: Database
    }
];

function Scale({ size, color }) {
    return <div style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>⚖️</div>;
}

export default function ProjectCommandCenter() {
    const [selectedCategory, setSelectedCategory] = useState('ALL');
    const categories = ['ALL', 'AI PRODUCTS', 'CLIMATE & OCEAN', 'ENTERPRISE', 'JAVA ENTERPRISE'];

    const filteredProjects = selectedCategory === 'ALL'
        ? projects
        : projects.filter(p => p.category === selectedCategory);

    return (
        <section id="work" className="section relative" style={{ padding: '120px 0', background: '#f8fafc' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <h2 style={{ fontSize: '4.5rem', fontWeight: 950, marginBottom: '1.5rem', letterSpacing: '-3px' }}>
                        The <span className="text-gradient">Portfolio</span>
                    </h2>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                style={{
                                    padding: '10px 24px',
                                    borderRadius: '30px',
                                    border: 'none',
                                    background: selectedCategory === cat ? 'var(--royal-blue)' : 'white',
                                    color: selectedCategory === cat ? 'white' : 'var(--text-muted)',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                                    transition: 'all 0.3s'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }}>
                    {filteredProjects.map((proj) => (
                        <div key={proj.id} className="glass" style={{
                            padding: '3rem',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                            cursor: 'pointer',
                            background: 'white',
                            border: '1px solid #f1f5f9',
                            borderRadius: '32px'
                        }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-15px)';
                                e.currentTarget.style.borderColor = 'var(--electric-blue)';
                                e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.08)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.borderColor = '#f1f5f9';
                                e.currentTarget.style.boxShadow = 'none';
                            }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                <div style={{ background: 'var(--soft-azure)', padding: '14px', borderRadius: '18px' }}>
                                    <proj.icon size={28} color="var(--royal-blue)" />
                                </div>
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, background: '#f8fafc', padding: '6px 12px', borderRadius: '12px', color: 'var(--text-muted)' }}>{proj.category}</span>
                            </div>

                            <h3 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '0.5rem', color: 'var(--deep-blue)' }}>{proj.title}</h3>
                            <p style={{ color: 'var(--royal-blue)', fontWeight: 800, fontSize: '0.9rem', marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{proj.tagline}</p>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', flex: 1, fontSize: '1.1rem', lineHeight: 1.6 }}>{proj.desc}</p>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '2rem', background: '#f8fafc', padding: '1rem', borderRadius: '16px' }}>
                                {Object.entries(proj.metrics).map(([key, val]) => (
                                    <div key={key} style={{ textAlign: 'center' }}>
                                        <div style={{ fontSize: '1rem', fontWeight: 900, color: 'var(--deep-blue)' }}>{val}</div>
                                        <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{key}</div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '2.5rem' }}>
                                {proj.tags.map(tag => (
                                    <span key={tag} style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', border: '1px solid #e2e8f0', padding: '6px 12px', borderRadius: '10px' }}>{tag}</span>
                                ))}
                            </div>

                            <a href={proj.github || proj.link || '#'} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                                <button className="magnetic-btn-outline" style={{ border: '1px solid var(--glass-border)', padding: '12px', borderRadius: '12px', width: '100%', fontWeight: 700, display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
                                    View Details <ArrowUpRight size={18} />
                                </button>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
