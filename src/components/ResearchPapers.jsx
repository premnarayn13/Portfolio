import { Search, ShieldAlert, Cpu, Network, Zap, ExternalLink, FileText } from 'lucide-react';

export default function ResearchPapers() {
    return (
        <section id="research-papers" className="section relative" style={{ background: '#f8fafc', padding: '120px 0' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--soft-azure)', color: 'var(--royal-blue)', padding: '6px 16px', borderRadius: '30px', fontWeight: 800, fontSize: '0.8rem', marginBottom: '1rem' }}>
                        <Search size={14} /> FORWARD INTELLIGENCE
                    </div>
                    <h2 style={{ fontSize: '4.5rem', fontWeight: 950, marginBottom: '1.5rem', letterSpacing: '-px' }}>
                        Scientific <span className="text-gradient">Inquiry</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.4rem', maxWidth: '800px', margin: '0 auto', fontWeight: 500 }}>
                        Exploring the boundaries of Quantum Computing and cybersecurity to build post-quantum resilient systems.
                    </p>
                </div>

                <div className="glass-panel" style={{
                    padding: '5rem',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '5rem',
                    alignItems: 'center',
                    background: 'white',
                    borderRadius: '40px',
                    boxShadow: '0 40px 100px rgba(0,0,0,0.05)'
                }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--electric-blue)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
                            <div style={{ width: '40px', height: '2px', background: 'var(--electric-blue)' }}></div>
                            Under Review
                        </div>
                        <h3 style={{ fontSize: '2.8rem', fontWeight: 950, color: 'var(--deep-blue)', lineHeight: 1.1, marginBottom: '2rem' }}>
                            Quantum Privacy Preservation System
                        </h3>
                        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '3rem', fontWeight: 500 }}>
                            (Under review): This research paper proposes a solution aims to provide privacy protection by combining quantum-based key security with data encryption.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <div style={{ background: 'var(--soft-azure)', padding: '10px', borderRadius: '10px', color: 'var(--royal-blue)' }}><ShieldAlert size={20} /></div>
                                <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>QDK</span>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <div style={{ background: 'var(--soft-azure)', padding: '10px', borderRadius: '10px', color: 'var(--royal-blue)' }}><Cpu size={20} /></div>
                                <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>QRNG</span>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <div style={{ background: 'var(--soft-azure)', padding: '10px', borderRadius: '10px', color: 'var(--royal-blue)' }}><Network size={20} /></div>
                                <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>BQC</span>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <div style={{ background: 'var(--soft-azure)', padding: '10px', borderRadius: '10px', color: 'var(--royal-blue)' }}><FileText size={20} /></div>
                                <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>AES-GCM</span>
                            </div>
                        </div>

                        <a href="https://drive.google.com/file/d/1sFy7bLTJCEMsSBmdmsawt0Cx1nKhzHu9/view" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                            <button className="magnetic-btn" style={{ padding: '18px 36px', fontSize: '1rem' }}>
                                View Full Paper <ExternalLink size={18} />
                            </button>
                        </a>
                    </div>

                    <div style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', inset: '-20px', background: 'var(--electric-blue)', opacity: 0.05, borderRadius: '40px', zIndex: 0 }}></div>
                        <div className="glass" style={{ padding: '3rem', position: 'relative', zIndex: 1, background: 'white', border: '1px solid #f1f5f9' }}>
                            <div style={{ width: '60px', height: '60px', background: 'var(--deep-blue)', borderRadius: '15px', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '2rem' }}>
                                <Zap size={30} />
                            </div>
                            <h4 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '1.2rem' }}>Quantum Resiliency</h4>
                            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontWeight: 500, fontSize: '1.1rem' }}>
                                This research bridges the gap between theoretical quantum physics and practical cryptographic applications, focusing on Blind Quantum Computing (BQC) for secure cloud operations.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
