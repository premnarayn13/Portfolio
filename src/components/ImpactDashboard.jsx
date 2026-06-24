import { Users, FileText, Globe, Trophy, Code } from 'lucide-react';

const stats = [
    { label: 'Coding Solutions', value: '2500+', subtext: 'LeetCode, CodeChef, SkillRack', icon: Code, color: '#f59e0b' },
    { label: 'Commits in GitHub', value: '150+', subtext: 'Active Project Contributions', icon: Users, color: '#3b82f6' },
    { label: 'Certifications', value: '15+', subtext: 'Across Multiple Domains', icon: Globe, color: '#10b981' },
    { label: 'Hackathon Wins', value: '5×', subtext: 'National & Regional Arena', icon: Trophy, color: '#ef4444' }
];

export default function ImpactDashboard() {
    return (
        <section id="impact" className="section relative" style={{ padding: '100px 0', background: '#0a192f' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '3rem' }}>
                    {stats.map((stat, i) => (
                        <div key={i} className="glass" style={{
                            padding: '3rem',
                            textAlign: 'center',
                            background: 'rgba(255, 255, 255, 0.02)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            borderRadius: '32px'
                        }}>
                            <div style={{ display: 'inline-flex', background: `${stat.color}15`, padding: '15px', borderRadius: '50%', color: stat.color, marginBottom: '1.5rem' }}>
                                <stat.icon size={30} />
                            </div>
                            <div style={{ fontSize: '3.5rem', fontWeight: 950, color: 'white', marginBottom: '0.5rem', lineHeight: 1 }}>{stat.value}</div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: stat.color, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>{stat.label}</div>
                            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{stat.subtext}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
