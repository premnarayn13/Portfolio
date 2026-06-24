import { Activity, ShieldAlert, Cpu, Network, Zap, PlayCircle, Info } from 'lucide-react';

export default function ProductInnovationLab() {
    return (
        <section id="innovation-lab" className="section relative" style={{ padding: '120px 0', background: '#0a192f', color: 'white' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.05)', color: 'var(--cyan-glow)', padding: '6px 16px', borderRadius: '30px', fontWeight: 800, fontSize: '0.8rem', marginBottom: '1rem' }}>
                        <Cpu size={14} /> INCUBATOR
                    </div>
                    <h2 style={{ fontSize: '4.5rem', fontWeight: 950, marginBottom: '1.5rem', color: 'white', letterSpacing: '-px' }}>
                        Product <span style={{ color: 'var(--cyan-glow)' }}>Lab</span>
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.4rem', maxWidth: '800px', margin: '0 auto', fontWeight: 500 }}>
                        Where research transforms into endorsed utility. Current focus: Transportation Intelligence and Road Safety.
                    </p>
                </div>

                <div className="glass" style={{
                    padding: '5rem',
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 0.8fr',
                    gap: '5rem',
                    alignItems: 'center',
                    background: 'rgba(255,255,255,0.02)',
                    borderRadius: '40px',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--cyan-glow)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
                            <div style={{ width: '40px', height: '2px', background: 'var(--cyan-glow)' }}></div>
                            Endorsed & Under Development
                        </div>
                        <h3 style={{ fontSize: '3.2rem', fontWeight: 950, color: 'white', lineHeight: 1.1, marginBottom: '2.5rem' }}>
                            Smart Vehicle Collision Prevention System
                        </h3>

                        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.25rem', lineHeight: 1.7, marginBottom: '3rem', fontWeight: 500 }}>
                            (Endorsed & under development): A hardware integrated smart collision prevention system for calculating vehicles avoid collision using mathematical application and providing alerts to the driver.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '4rem' }}>
                            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <ShieldAlert size={28} color="var(--cyan-glow)" style={{ marginBottom: '1.5rem' }} />
                                <h4 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: '0.5rem', color: 'white' }}>Accident Prevention</h4>
                                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem' }}>Rear-end & Head-on collision prevention for Indian highways.</p>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <Activity size={28} color="var(--cyan-glow)" style={{ marginBottom: '1.5rem' }} />
                                <h4 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: '0.5rem', color: 'white' }}>Smart Safety</h4>
                                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem' }}>Road safety intelligence specifically optimized for night driving.</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem' }}>
                            <a href="https://drive.google.com/drive/folders/1Szz9FBKLRX4ddshaBoKaPStrCLomWMxG" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                                <button className="magnetic-btn" style={{ background: 'var(--cyan-glow)', color: 'var(--deep-blue)', padding: '18px 40px', fontWeight: 900 }}>
                                    <PlayCircle size={20} /> View Project Folders
                                </button>
                            </a>
                            <button className="magnetic-btn-outline" style={{ border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '18px 40px' }}>
                                <Info size={20} /> Research Origin
                            </button>
                        </div>
                    </div>

                    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                        <div style={{ position: 'absolute', width: '300px', height: '300px', background: 'var(--cyan-glow)', opacity: 0.1, filter: 'blur(100px)', zIndex: 0 }}></div>
                        <div style={{
                            width: '100%',
                            aspectRatio: '1',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '50%',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            position: 'relative',
                            zIndex: 1
                        }}>
                            <div style={{ width: '80%', height: '80%', border: '4px dashed rgba(6, 182, 212, 0.2)', borderRadius: '50%', animation: 'spin 20s linear infinite' }}></div>
                            <div style={{ position: 'absolute', color: 'var(--cyan-glow)', textAlign: 'center' }}>
                                <div style={{ fontSize: '3rem', fontWeight: 950 }}>SCPS</div>
                                <div style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px' }}>v1.0 Ready</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
