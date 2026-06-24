import { useState } from 'react';
import { Mail, Phone, MapPin, Download, GitBranch, Briefcase, Send, Zap } from 'lucide-react';

export default function ContactHub() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: 'loading', text: 'Transmitting Signal...' });

        // Resend API Token from environment variables
        const RESEND_TOKEN = import.meta.env.VITE_RESEND_TOKEN;
        // -----------------------------------

        try {
            const response = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${RESEND_TOKEN}`,
                },
                body: JSON.stringify({
                    from: 'Portfolio <onboarding@resend.dev>',
                    to: ['naraynpremnl1304@gmail.com'],
                    subject: `New Contact from ${formData.name}`,
                    html: `
                        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                            <h2 style="color: #1d4ed8;">New Contact Message</h2>
                            <p><strong>Name:</strong> ${formData.name}</p>
                            <p><strong>Email:</strong> ${formData.email}</p>
                            <hr />
                            <p><strong>Message:</strong></p>
                            <p style="white-space: pre-wrap;">${formData.message}</p>
                        </div>
                    `
                }),
            });

            if (response.ok) {
                setStatus({ type: 'success', text: 'Message Transmitted Successfully!' });
                setFormData({ name: '', email: '', message: '' });
            } else {
                throw new Error('Failed to send');
            }
        } catch (error) {
            setStatus({ type: 'error', text: 'Signal Interrupted. Check your connection.' });
        }
    };
    return (
        <div style={{ position: 'relative', overflow: 'hidden' }}>

            {/* 
        ==============================
        SECTION 17: FUTURE VISION 
        ==============================
      */}
            <section style={{ height: '30vh', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 11 }}>
                <div style={{ width: '100%', height: '1px', background: 'linear-gradient(90deg, transparent, var(--soft-azure), transparent)' }}></div>
            </section>

            {/* 
        ==============================
        SECTION 19/20: CONTACT HUB & FOOTER
        ==============================
      */}
            <section id="contact" style={{ padding: '6rem 0 2rem 0', background: '#0a192f', color: 'white', position: 'relative' }}>
                {/* Aurora / Neural background for contact */}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '30px 30px', opacity: 0.5 }}></div>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, var(--cyan-glow), transparent)' }}></div>

                <div className="container relative" style={{ zIndex: 10 }}>
                    {/* Hiring Card moved to top */}
                    <div style={{
                        padding: '3rem',
                        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)',
                        borderRadius: '32px',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        marginBottom: '6rem'
                    }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem', color: 'var(--cyan-glow)' }}>
                                    <Zap size={20} />
                                    <span style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Open for Opportunities</span>
                                </div>
                                <h3 style={{ fontSize: '2.4rem', fontWeight: 950, color: 'white', lineHeight: 1.1, marginBottom: '1rem' }}>Currently open to Software Engineer and Developer roles.</h3>
                                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem', fontWeight: 600 }}>
                                    Good AI knowledge with experience in building end-to-end intelligent systems.
                                </p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', fontWeight: 700, marginBottom: '2rem' }}>
                                    <MapPin size={18} /> <span>Brayant Nagar, 1st Street, West, Thoothukudi, 628008</span>
                                </div>
                                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'flex-end' }}>
                                    <a href="https://drive.google.com/file/d/1KVYhc4OumKob9PMSy-sSDsw45X05sVnt/view?usp=sharing" target="_blank" rel="noreferrer" className="magnetic-btn" style={{ padding: '16px 36px', background: 'white', color: 'var(--deep-blue)', textDecoration: 'none' }}>
                                        View Professional CV
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(350px, 1.2fr)', gap: '4rem' }}>

                        {/* Left: Contact Info & Resume */}
                        <div style={{ paddingRight: '2rem' }}>
                            <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '3rem', color: 'white' }}>Contact <span style={{ color: 'var(--cyan-glow)' }}>Hub</span></h2>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                                {[
                                    { icon: MapPin, text: 'India' },
                                    { icon: Phone, text: "+91 9600371004" },
                                    { icon: Mail, text: "naraynpremnl1304@gmail.com" }
                                ].map((info, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'rgba(255,255,255,0.9)' }}>
                                        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '12px', borderRadius: '50%' }}>
                                            <info.icon size={20} color="var(--cyan-glow)" />
                                        </div>
                                        <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>{info.text}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Clean Contact Info */}
                        </div>

                        {/* Right: Contact Form */}
                        <div style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(20px)',
                            padding: '3rem',
                            borderRadius: '24px',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                        }}>
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <label style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                        placeholder="John Doe"
                                        style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px', borderRadius: '12px', color: 'white', outline: 'none', transition: 'border 0.3s' }}
                                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--cyan-glow)'}
                                        onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                                    />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <label style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        placeholder="john@company.com"
                                        style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px', borderRadius: '12px', color: 'white', outline: 'none', transition: 'border 0.3s' }}
                                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--cyan-glow)'}
                                        onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                                    />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <label style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>Message</label>
                                    <textarea
                                        rows="4"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                        placeholder="How can we work together?"
                                        style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '14px', borderRadius: '12px', color: 'white', outline: 'none', resize: 'none', transition: 'border 0.3s' }}
                                        onFocus={(e) => e.currentTarget.style.borderColor = 'var(--cyan-glow)'}
                                        onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                                    ></textarea>
                                </div>
                                {status.text && (
                                    <p style={{
                                        fontSize: '0.9rem',
                                        textAlign: 'center',
                                        color: status.type === 'error' ? '#ef4444' : status.type === 'success' ? '#10b981' : 'var(--cyan-glow)',
                                        fontWeight: 700
                                    }}>
                                        {status.text}
                                    </p>
                                )}
                                <button type="submit" disabled={status.type === 'loading'} className="magnetic-btn" style={{ background: 'var(--cyan-glow)', color: 'var(--deep-blue)', width: '100%', marginTop: '1rem', padding: '16px', display: 'flex', justifyContent: 'center', gap: '8px', opacity: status.type === 'loading' ? 0.5 : 1 }}>
                                    {status.type === 'loading' ? 'Encrypting...' : 'Send Message'} <Send size={20} />
                                </button>
                            </form>
                        </div>

                    </div>

                    {/* Footer */}


                    <footer style={{ paddingBottom: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 900, color: 'white' }}>PREM<span style={{ color: 'var(--cyan-glow)' }}>-ZONE</span></h2>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>© 2026 Prem Narayn N L. Engineered with Precision.</p>
                    </footer>
                </div>
            </section>
        </div>
    );
}
