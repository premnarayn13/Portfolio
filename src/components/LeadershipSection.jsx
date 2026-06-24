import { Users, UserCheck, Briefcase, Star, Zap, ChevronRight, GraduationCap, Presentation } from 'lucide-react';
import gdgImg from '../assets/Prem_GDG.jpg';
import mentorImg from '../assets/Prem_Mentor.jpeg';

export default function LeadershipSection() {
    return (
        <section id="leadership" className="section relative" style={{ padding: '120px 0', background: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '8rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--soft-azure)', color: 'var(--royal-blue)', padding: '6px 16px', borderRadius: '30px', fontWeight: 800, fontSize: '0.8rem', marginBottom: '1rem' }}>
                        <Users size={14} /> IMPACT & LEADERSHIP
                    </div>
                    <h2 style={{ fontSize: '4.5rem', fontWeight: 950, marginBottom: '1.5rem', letterSpacing: '-px' }}>
                        Community <span className="text-gradient">Architect</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.4rem', maxWidth: '800px', margin: '0 auto', fontWeight: 500 }}>
                        Leading technical communities and mentoring the next generation of engineers through structured growth and institutional events.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>

                    {/* GDG Leadership */}
                    <div className="glass-panel reveal fade-bottom" style={{
                        padding: '4rem',
                        background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)',
                        border: '1px solid #dbeafe',
                        borderRadius: '40px',
                        boxShadow: '0 20px 40px rgba(37, 99, 235, 0.1)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
                            <div style={{ width: '100%', height: '250px', background: 'white', borderRadius: '22px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', marginBottom: '2rem' }}>
                                <img src={gdgImg} alt="GDG Leadership" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        </div>

                        <h3 style={{ fontSize: '2.5rem', fontWeight: 950, color: 'var(--deep-blue)', marginBottom: '1rem' }}>Google Developer Groups</h3>
                        <p style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--royal-blue)', marginBottom: '2rem' }}>Co-Lead, Data Science Domain</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                <div style={{ minWidth: '24px', height: '24px', borderRadius: '50%', background: 'var(--electric-blue)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}><ChevronRight size={14} /></div>
                                <p style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1.1rem' }}>Selected after 4 rigorous interview rounds</p>
                            </div>
                            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                <div style={{ minWidth: '24px', height: '24px', borderRadius: '50%', background: 'var(--electric-blue)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}><ChevronRight size={14} /></div>
                                <p style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1.1rem' }}>Organized 5+ major technical events and outreach</p>
                            </div>
                            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                <div style={{ minWidth: '24px', height: '24px', borderRadius: '50%', background: 'var(--electric-blue)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}><ChevronRight size={14} /></div>
                                <p style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1.1rem' }}>Managed community engagement and technical roadmaps</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '15px' }}>
                            <span style={{ padding: '8px 16px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', fontWeight: 700, fontSize: '0.9rem' }}>Event Management</span>
                            <span style={{ padding: '8px 16px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', fontWeight: 700, fontSize: '0.9rem' }}>Technical Outreach</span>
                        </div>
                    </div>

                    {/* Mentorship */}
                    <div className="glass-panel reveal fade-bottom" style={{
                        padding: '4rem',
                        background: 'linear-gradient(135deg, #ffffff 0%, #f0fdfa 100%)',
                        border: '1px solid #ccfbf1',
                        borderRadius: '40px',
                        boxShadow: '0 20px 40px rgba(16, 185, 129, 0.1)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
                            <div style={{ width: '100%', height: '250px', background: 'var(--soft-azure)', borderRadius: '22px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--royal-blue)', overflow: 'hidden', marginBottom: '2rem' }}>
                                <img src={mentorImg} alt="COE Mentorship" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        </div>

                        <h3 style={{ fontSize: '2.5rem', fontWeight: 950, color: 'var(--deep-blue)', marginBottom: '1rem' }}>COE Technical Mentor</h3>
                        <p style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--electric-blue)', marginBottom: '2rem' }}>Data Science & Analytics</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                <div style={{ minWidth: '24px', height: '24px', borderRadius: '50%', background: 'var(--royal-blue)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}><Star size={14} fill="white" /></div>
                                <p style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1.1rem' }}>Data Science Roadmap & Career Guidance</p>
                            </div>
                            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                <div style={{ minWidth: '24px', height: '24px', borderRadius: '50%', background: 'var(--royal-blue)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}><Star size={14} fill="white" /></div>
                                <p style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1.1rem' }}>KPI Project Guidance & Data Handling Fundamentals</p>
                            </div>
                            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                <div style={{ minWidth: '24px', height: '24px', borderRadius: '50%', background: 'var(--royal-blue)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white' }}><Star size={14} fill="white" /></div>
                                <p style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1.1rem' }}>Conducted Data Analytics & Visualization Sessions</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '15px' }}>
                            <span style={{ padding: '8px 16px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', fontWeight: 700, fontSize: '0.9rem' }}>KPI Projects</span>
                            <span style={{ padding: '8px 16px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', fontWeight: 700, fontSize: '0.9rem' }}>Visualization</span>
                        </div>
                    </div>

                </div>

                {/* Public Speaking Bar */}
                <div className="glass" style={{ marginTop: '4rem', padding: '2.5rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white' }}>
                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <div style={{ background: '#f1f5f9', padding: '15px', borderRadius: '50%', color: 'var(--text-main)' }}>
                            <Presentation size={30} />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '1.3rem', fontWeight: 900 }}>Public Speaking & Presentation</h4>
                            <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Frequent presenter at institutional tech expos and community meetups.</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                        {[1, 2, 3, 4, 5].map(s => <Zap key={s} size={16} fill="var(--royal-blue)" color="var(--royal-blue)" />)}
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes fancyArise {
                    0% { opacity: 0; transform: translateY(60px) scale(0.9); filter: blur(20px); }
                    100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
                }
            `}</style>
        </section>
    );
}
