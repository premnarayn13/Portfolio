import { useState, useEffect } from 'react';
import { Code, ExternalLink, Trophy, Star, GitBranch, Globe, Terminal, Cpu, ChevronDown, Activity, ShieldCheck, Zap } from 'lucide-react';

const platforms = [
    { name: 'LeetCode', color: '#f59e0b', solved: '300+', rank: '1672 Peak', detail: '40+ Contests', link: 'https://leetcode.com/u/PremNaraynNL/', h1: 'Max Rating: 1672', h2: 'Daily Streak: 50+' },
    { name: 'SkillRack', color: '#3b82f6', solved: '1500+', rank: 'Expert', detail: '900+ C, 300+ Java', link: 'https://skillrack.com', h1: 'Problem Solver', h2: 'Fast C Solver' },
    { name: 'CodeChef', color: '#5b3921', solved: '1000+', rank: 'Diamond', detail: '25+ Contests', link: 'https://www.codechef.com/users/prem_narayn', h1: 'Diamond Badge', h2: 'Contest Ready' },
    { name: 'HackerRank', color: '#10b981', solved: '5 Star', rank: 'Java & C', detail: 'Advanced Skills', link: 'https://www.hackerrank.com/profile/premnarayn_nl201', h1: '5-Star Java', h2: '5-Star C' },
    { name: 'CodeForces', color: '#ef4444', solved: '10+', rank: 'Newbie', detail: 'Algorithm Design', link: 'https://codeforces.com/profile/PremNaraynNL', h1: 'Problem Solver', h2: 'Contestant' },
    { name: 'GeeksforGeeks', color: '#2f8d46', solved: '30+', rank: 'Active', detail: 'DSA Mastery', link: 'https://www.geeksforgeeks.org/user/premnaraynnl/', h1: 'Problem Solver', h2: 'DSA Expert' },
    { name: 'GitHub', color: '#ffffff', solved: '30+ Repos', rank: 'Active', detail: 'Open Source', link: 'https://github.com/premnarayn13', h1: 'AI Projects', h2: 'Full Stack Dev' },
];

export default function CodingProfile() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [rotation, setRotation] = useState(0);
    const [isSpinning, setIsSpinning] = useState(false);

    const activePlatform = platforms[selectedIndex];

    const spinToRandom = () => {
        if (isSpinning) return;
        setIsSpinning(true);
        const randomSpins = 6 + Math.floor(Math.random() * 5);
        const randomIndex = Math.floor(Math.random() * platforms.length);
        const sectorAngle = 360 / platforms.length;
        const newRotation = rotation + (randomSpins * 360) + (selectedIndex - randomIndex) * sectorAngle;
        setRotation(newRotation);
        setTimeout(() => {
            setSelectedIndex(randomIndex);
            setIsSpinning(false);
        }, 3000);
    };

    const handleWheelClick = (index) => {
        if (isSpinning) return;
        const sectorAngle = 360 / platforms.length;
        const diff = (selectedIndex - index);
        setRotation(rotation + diff * sectorAngle);
        setSelectedIndex(index);
    };

    const generateConicGradient = () => {
        let gradient = 'conic-gradient(';
        const sectorSize = 100 / platforms.length;
        platforms.forEach((p, i) => {
            const start = i * sectorSize;
            const end = (i + 1) * sectorSize;
            gradient += `${p.color}25 ${start}%, ${p.color}25 ${end}%${i === platforms.length - 1 ? ')' : ','}`;
        });
        return gradient;
    };

    return (
        <section id="coding-profile" className="section relative" style={{ background: '#020617', color: 'white', padding: '100px 0', overflow: 'hidden' }}>
            {/* Background Decor */}
            <div style={{ position: 'absolute', top: '10%', right: '5%', width: '600px', height: '600px', background: activePlatform.color + '10', filter: 'blur(150px)', borderRadius: '50%', transition: 'all 0.8s ease' }}></div>

            <div className="container relative" style={{ zIndex: 10 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '4rem', alignItems: 'center' }}>

                    {/* LEFT PART: INFO REPRESENTATION (Now inside its own card) */}
                    <div style={{
                        background: 'rgba(255,255,255,0.03)',
                        backdropFilter: 'blur(30px)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '48px',
                        padding: '4rem',
                        boxShadow: '0 40px 100px rgba(0,0,0,0.4)',
                        animation: 'zoomInReveal 0.6s ease-out'
                    }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: '10px',
                            background: activePlatform.color, color: (activePlatform.color === '#ffffff' ? '#000' : '#fff'),
                            padding: '6px 16px', borderRadius: '40px', fontWeight: 900,
                            fontSize: '0.65rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '2px',
                            boxShadow: `0 0 30px ${activePlatform.color}40`,
                            transition: 'all 0.5s ease'
                        }}>
                            <Zap size={12} /> Profile Intelligence
                        </div>

                        <h2 style={{ fontSize: '3.5rem', fontWeight: 950, marginBottom: '0.2rem', letterSpacing: '-2px', color: 'white', lineHeight: 1 }}>
                            {activePlatform.name}
                        </h2>
                        <p style={{ fontSize: '1.1rem', color: 'white', opacity: 0.6, fontWeight: 700, marginBottom: '3rem' }}>{activePlatform.detail}</p>

                        <div key={selectedIndex} style={{ animation: 'zoomInReveal 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${activePlatform.color}30`, padding: '2rem', borderRadius: '24px' }}>
                                    <p style={{ fontSize: '0.7rem', fontWeight: 900, color: 'white', opacity: 0.4, textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '1px' }}>Solutions</p>
                                    <p style={{ fontSize: '2.5rem', fontWeight: 950, color: 'white', lineHeight: 1 }}>{activePlatform.solved}</p>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', padding: '2rem', borderRadius: '24px' }}>
                                    <p style={{ fontSize: '0.7rem', fontWeight: 900, color: 'white', opacity: 0.4, textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '1px' }}>Global Rating</p>
                                    <p style={{ fontSize: '2.5rem', fontWeight: 950, color: 'white', lineHeight: 1 }}>{activePlatform.rank}</p>
                                </div>
                            </div>

                            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white', fontWeight: 800, fontSize: '1rem', marginBottom: '8px' }}>
                                            <Trophy size={18} color={activePlatform.color} /> {activePlatform.h1}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white', fontWeight: 800, fontSize: '1rem' }}>
                                            <Star size={18} color={activePlatform.color} /> {activePlatform.h2}
                                        </div>
                                    </div>
                                    <a href={activePlatform.link} target="_blank" rel="noreferrer" style={{
                                        background: 'white', color: '#000', padding: '14px 28px', borderRadius: '16px',
                                        fontWeight: 900, textDecoration: 'none', fontSize: '0.9rem', transition: 'all 0.3s ease',
                                        boxShadow: '0 10px 30px rgba(255,255,255,0.1)'
                                    }}>
                                        Visit {activePlatform.name}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT PART: THE NAMED COMPASS */}
                    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '550px' }}>

                        <div style={{ position: 'absolute', top: '10px', color: activePlatform.color, zIndex: 100, transition: 'color 0.4s' }}>
                            <ChevronDown size={60} style={{ animation: 'wheel-bounce 2s infinite' }} />
                        </div>

                        <div style={{
                            width: '440px',
                            height: '440px',
                            minWidth: '440px',
                            minHeight: '440px',
                            borderRadius: '50%',
                            background: generateConicGradient(),
                            border: '12px solid rgba(255,255,255,0.03)',
                            position: 'relative',
                            transition: 'transform 3s cubic-bezier(0.16, 1, 0.3, 1)',
                            transform: `rotate(${rotation}deg)`,
                            boxShadow: '0 0 80px rgba(0,0,0,0.5)',
                            display: 'block' // Ensure it's not collapsed
                        }}>
                            {platforms.map((p, i) => {
                                const angle = (i * 360) / platforms.length;
                                // Shift angle back by 90deg so index 0 is at the top position
                                const finalAngle = angle;
                                return (
                                    <div
                                        key={p.name}
                                        onClick={() => handleWheelClick(i)}
                                        style={{
                                            position: 'absolute',
                                            top: '50%', left: '50%',
                                            width: '80px', height: '120px',
                                            marginLeft: '-40px', marginTop: '-60px',
                                            transform: `rotate(${finalAngle}deg) translate(0, -145px)`,
                                            cursor: 'pointer',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            flexDirection: 'column',
                                            zIndex: 10
                                        }}
                                    >
                                        <div style={{
                                            transform: `rotate(${-finalAngle}deg)`,
                                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px'
                                        }}>
                                            <div style={{
                                                padding: '10px',
                                                background: selectedIndex === i ? 'white' : 'rgba(255,255,255,0.05)',
                                                borderRadius: '12px',
                                                color: selectedIndex === i ? '#000' : p.color,
                                                boxShadow: selectedIndex === i ? `0 0 30px white` : 'none',
                                                transform: selectedIndex === i ? 'scale(1.15)' : 'scale(1)',
                                                transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                                                border: `1px solid ${p.color}40`
                                            }}>
                                                {p.name === 'GitHub' ? <GitBranch size={18} /> : <Terminal size={18} />}
                                            </div>
                                            <span style={{
                                                fontSize: '0.6rem', fontWeight: 950,
                                                color: selectedIndex === i ? 'white' : 'rgba(255,255,255,0.4)',
                                                textTransform: 'uppercase', letterSpacing: '1px',
                                                background: selectedIndex === i ? 'rgba(255,255,255,0.1)' : 'transparent',
                                                padding: '3px 8px', borderRadius: '20px'
                                            }}>{p.name}</span>
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Hub */}
                            <div
                                onClick={spinToRandom}
                                style={{
                                    position: 'absolute', top: '50%', left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    width: '100px', height: '100px',
                                    borderRadius: '50%', background: 'white',
                                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                                    cursor: 'pointer', zIndex: 110,
                                    boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
                                    border: '6px solid #020617',
                                    transition: 'all 0.4s'
                                }}
                            >
                                <div style={{
                                    color: '#020617',
                                    fontWeight: 950,
                                    fontSize: '0.8rem',
                                    textTransform: 'uppercase',
                                    transform: `rotate(${-rotation}deg)`
                                }}>
                                    {isSpinning ? '...' : 'SPIN'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
