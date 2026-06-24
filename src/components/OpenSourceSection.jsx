import { GitBranch, Box, Code, Zap, ExternalLink, GitCommit, GitPullRequest } from 'lucide-react';

export default function OpenSourceSection() {
    return (
        <section id="open-source" className="section relative" style={{ width: '100%', padding: '0', background: 'transparent' }}>
            <div className="container" style={{ padding: '0' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--soft-azure)', color: 'var(--royal-blue)', padding: '6px 16px', borderRadius: '30px', fontWeight: 800, fontSize: '0.8rem', marginBottom: '1rem' }}>
                        <GitBranch size={14} /> THE COMMONS
                    </div>
                    <h2 style={{ fontSize: '3.5rem', fontWeight: 950, marginBottom: '0.5rem', letterSpacing: '-px' }}>
                        Open <span className="text-gradient">Source</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', fontWeight: 500 }}>
                        Contributing to the global developer ecosystem through specialized libraries and algorithmic simulations.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                    {/* Strayner Library */}
                    <div className="glass-panel" style={{ padding: '2.5rem', background: 'white' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ background: 'var(--soft-azure)', padding: '12px', borderRadius: '15px', color: 'var(--royal-blue)' }}>
                                <Box size={28} />
                            </div>
                            <span style={{ padding: '4px 12px', background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted)' }}>PYTHON LIBRARY</span>
                        </div>

                        <h3 style={{ fontSize: '2rem', fontWeight: 950, color: 'var(--deep-blue)', marginBottom: '0.5rem' }}>Strayner</h3>
                        <p style={{ color: 'var(--royal-blue)', fontWeight: 800, marginBottom: '1.5rem', fontSize: '0.9rem' }}>Co-Author | RAG Formatting Engine</p>

                        <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '2rem', fontWeight: 500 }}>
                            A specialized Python library designed to optimize RAG formatting. Ensures context-aware responses and structures LLM outputs with high-fidelity refinement.
                        </p>

                        <div style={{ display: 'flex', gap: '15px', marginBottom: '2.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-main)', fontSize: '0.85rem' }}><GitCommit size={16} /> Context Aware</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-main)', fontSize: '0.85rem' }}><GitPullRequest size={16} /> Output Refinement</div>
                        </div>

                        <button className="magnetic-btn-outline" style={{ width: '100%', padding: '12px', borderRadius: '12px', fontSize: '0.9rem' }}>
                            View Repository <ExternalLink size={16} />
                        </button>
                    </div>

                    {/* CPU Scheduling Package */}
                    <div className="glass-panel" style={{ padding: '2.5rem', background: 'white' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ background: 'var(--soft-azure)', padding: '12px', borderRadius: '15px', color: 'var(--royal-blue)' }}>
                                <Code size={28} />
                            </div>
                            <span style={{ padding: '4px 12px', background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted)' }}>JAVA PACKAGE</span>
                        </div>

                        <h3 style={{ fontSize: '2rem', fontWeight: 950, color: 'var(--deep-blue)', marginBottom: '0.5rem' }}>CPU Scheduler</h3>
                        <p style={{ color: 'var(--royal-blue)', fontWeight: 800, marginBottom: '1.5rem', fontSize: '0.9rem' }}>OS Process Simulation</p>

                        <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '2rem', fontWeight: 500 }}>
                            A high-fidelity Java package implementing core OS scheduling algorithms including FCFS, SJF, and Round Robin. Designed for deep simulation of process management.
                        </p>

                        <div style={{ display: 'flex', gap: '15px', marginBottom: '2.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-main)', fontSize: '0.85rem' }}><Zap size={16} /> FCFS / SJF</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'var(--text-main)', fontSize: '0.85rem' }}><Zap size={16} /> Round Robin</div>
                        </div>

                        <button className="magnetic-btn-outline" style={{ width: '100%', padding: '12px', borderRadius: '12px', fontSize: '0.9rem' }}>
                            View Source <ExternalLink size={16} />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}
