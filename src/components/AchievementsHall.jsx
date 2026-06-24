import { Trophy, Star, Award } from 'lucide-react';
import genaiImg from '../assets/Gen-AI_HAckathon.jpeg';
import aidatathonImg from '../assets/AI_Datathon.jpeg';
import qubitronImg from '../assets/Qubitron_CIT.jpeg';
import creatatonImg from '../assets/Creatathon.jpeg';
import gdgHacksprintImg from '../assets/GDG_HackSprint.jpeg';
import thiranImg from '../assets/Thiran.jpeg';

const hackathons = [
    { title: "GenAI Hackathon", issuer: "IBM & SmartBridge", type: "RUNNER-UP", icon: Trophy, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.05)', image: genaiImg },
    { title: "AiDatathon", issuer: "Institutional", type: "2nd RUNNER-UP", icon: Trophy, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.05)', image: aidatathonImg },
    { title: "Qubitron'25", issuer: "CIT", type: "RUNNER-UP", icon: Trophy, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.05)', image: qubitronImg },
    { title: "Creataton'24", issuer: "Institutional", type: "1st PLACE", icon: Trophy, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.05)', image: creatatonImg },
    { title: "GDG HackSprint", issuer: "Institutional", type: "WINNER", icon: Award, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.05)', image: gdgHacksprintImg },
    { title: "Thiran 2.0", issuer: "Institutional", type: "RUNNER-UP", icon: Award, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.05)', image: thiranImg },
];

export default function AchievementsHall() {
    return (
        <section id="achievements" className="section relative" style={{ background: '#ffffff', padding: '120px 0', overflow: 'hidden' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <h2 style={{ fontSize: '4.5rem', fontWeight: 950, marginBottom: '1.5rem', letterSpacing: '-3px' }}>
                        Hackathon <span className="text-gradient">Wall</span>
                    </h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '2.5rem'
                }}>
                    {hackathons.map((ach, i) => (
                        <div key={i} className="glass" style={{
                            padding: '2.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                            cursor: 'pointer',
                            background: ach.bg,
                            border: `2px solid ${ach.color}20`,
                            borderRadius: '32px'
                        }}>
                            <div style={{
                                width: '100%',
                                height: '200px',
                                background: 'white',
                                borderRadius: '20px',
                                marginBottom: '2rem',
                                overflow: 'hidden',
                                position: 'relative'
                            }}>
                                <img src={ach.image} alt={ach.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 1.0 }} />
                                <div style={{ position: 'absolute', top: '15px', right: '15px', background: ach.color, padding: '10px', borderRadius: '12px', color: 'white' }}>
                                    <ach.icon size={24} />
                                </div>
                            </div>

                            <span style={{ fontSize: '0.75rem', color: ach.color, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>
                                {ach.type}
                            </span>

                            <h4 style={{ fontSize: '1.8rem', fontWeight: 950, color: 'var(--deep-blue)', marginBottom: '0.5rem' }}>{ach.title}</h4>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', fontWeight: 600 }}>{ach.issuer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
