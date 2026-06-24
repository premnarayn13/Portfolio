import { Award, GraduationCap, MapPin, Download, GitBranch, Briefcase, User, Mail, Phone, ExternalLink } from 'lucide-react';

const identityCards = [
    { icon: Award, title: 'Logical Thinker', desc: 'Structured approach to logic' },
    { icon: User, title: 'Innovator', desc: 'Developing novel solutions' },
    { icon: GraduationCap, title: 'Research Driven', desc: 'Quantum & AI explorations' },
    { icon: Briefcase, title: 'Product Oriented', desc: 'User-centric architecture' },
    { icon: Award, title: 'Team Collaborator', desc: 'Dynamic group contributions' },
    { icon: User, title: 'Exploring AI World', desc: 'Quantum security research' },
    { icon: GraduationCap, title: 'Competitive Programmer', desc: 'High-speed problem solver' },
    { icon: Briefcase, title: 'Public Speaker', desc: 'Technical presentation skills' },
];

export default function AboutSection() {
    return (
        <section id="about" className="section relative" style={{ zIndex: 10, padding: '120px 0', overflow: 'hidden' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '8rem' }}>
                    <h2 style={{ fontSize: '4rem', fontWeight: 950, marginBottom: '1.5rem', letterSpacing: '-2px' }}>
                        Academic <span className="text-gradient">& Personal</span> Matrix
                    </h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: '4rem', alignItems: 'stretch' }}>

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <div className="glass-panel" style={{ padding: '3.5rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '40px', height: '100%', boxSizing: 'border-box' }}>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 950, marginBottom: '2.5rem', letterSpacing: '-1px' }}>Personal Info</h3>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
                                <div style={{ borderLeft: '4px solid var(--electric-blue)', paddingLeft: '1.5rem' }}>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Degree</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 900 }}>B.Tech AI & Data Science</p>
                                </div>
                                <div style={{ borderLeft: '4px solid var(--electric-blue)', paddingLeft: '1.5rem' }}>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Batch</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 900 }}>2024 – 2028</p>
                                </div>
                                <div style={{ borderLeft: '4px solid var(--electric-blue)', paddingLeft: '1.5rem' }}>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Current CGPA</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 950, color: 'var(--royal-blue)' }}>8.70</p>
                                    <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginTop: '4px' }}>Sri Eshwar college of Engineering, Coimbatore</p>
                                </div>
                                <div style={{ borderLeft: '4px solid var(--royal-blue)', paddingLeft: '1.5rem' }}>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Mobile</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 900 }}>+91 9600371004</p>
                                </div>
                                <div style={{ borderLeft: '4px solid var(--electric-blue)', paddingLeft: '1.5rem' }}>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>12th Mark (CBSE)</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 900 }}>86.6%</p>
                                </div>
                                <div style={{ borderLeft: '4px solid #10b981', paddingLeft: '1.5rem' }}>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>10th Mark (CBSE)</p>
                                    <p style={{ fontSize: '1.2rem', fontWeight: 900 }}>89.0%</p>
                                    <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginTop: '4px' }}>Sakthi Vinayakar Hindu Vidyalaya</p>
                                </div>
                            </div>

                            <hr style={{ margin: '3rem 0', opacity: 0.1 }} />

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '1.1rem', fontWeight: 700 }}>
                                    <MapPin size={20} color="var(--electric-blue)" /> Kinathukadavu, Coimbatore
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '1.1rem', fontWeight: 700 }}>
                                    <Mail size={20} color="var(--electric-blue)" /> naraynpremnl1304@gmail.com
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', fontSize: '1rem', fontWeight: 700, color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                    <MapPin size={18} color="var(--electric-blue)" style={{ marginTop: '4px' }} />
                                    <span>Brayant NAgar, 1st Street, West,<br /> Thoosthukudi, 628008</span>
                                </div>
                            </div>
                        </div>

                        {/* Social Connections */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
                            <a href="https://www.linkedin.com/in/prem-narayn-n-l-86097b327/" target="_blank" rel="noreferrer" className="glass" style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', textDecoration: 'none', border: '1px solid #e2e8f0', borderRadius: '24px', background: 'white', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
                                <div style={{ background: '#0077b5', padding: '12px', borderRadius: '12px', color: 'white' }}><Briefcase size={20} /></div>
                                <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>LinkedIn</span>
                            </a>
                            <a href="https://github.com/premnarayn13" target="_blank" rel="noreferrer" className="glass" style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', textDecoration: 'none', border: '1px solid #e2e8f0', borderRadius: '24px', background: 'white', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
                                <div style={{ background: '#333', padding: '12px', borderRadius: '12px', color: 'white' }}><GitBranch size={20} /></div>
                                <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>GitHub</span>
                            </a>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', height: '100%' }}>
                        {identityCards.map((card, i) => (
                            <div key={i} className="glass" style={{ padding: '2rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div style={{ padding: '10px', background: 'var(--soft-azure)', borderRadius: '10px', color: 'var(--electric-blue)' }}><card.icon size={20} /></div>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{card.title}</h4>
                                </div>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>{card.desc}</p>
                            </div>
                        ))}
                        <a href="https://drive.google.com/file/d/1KVYhc4OumKob9PMSy-sSDsw45X05sVnt/view?usp=sharing" target="_blank" rel="noreferrer" className="magnetic-btn" style={{ gridColumn: 'span 2', padding: '24px', fontSize: '1.1rem', textDecoration: 'none' }}>
                            <Download size={22} /> View Professional CV
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}
