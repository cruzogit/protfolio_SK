import React, { useEffect } from 'react';

const ProjectDetail = ({ project, onBack }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <section className="project-detail" style={{ padding: '120px 0 60px 0', minHeight: '100vh', color: 'var(--text-color)', position: 'relative', zIndex: 10 }}>
            <div className="container">
                <button 
                    onClick={onBack} 
                    className="btn-outline" 
                    style={{ marginBottom: '40px', display: 'inline-flex', padding: '10px 20px', fontSize: '0.95rem' }}
                >
                    <i className='bx bx-left-arrow-alt' style={{ marginRight: '8px' }}></i> Back to Portfolio
                </button>

                <div data-aos="fade-up">
                    <span className="section-tag">{project.role || "Project Showcase"}</span>
                    <h1 style={{ fontSize: '3rem', marginBottom: '20px', color: 'var(--text-color)' }}>{project.title}</h1>
                    <p style={{ fontSize: '1.1rem', color: '#aaa', maxWidth: '800px', lineHeight: '1.8' }}>
                        {project.overview}
                    </p>
                </div>

                {project.videos && project.videos.length > 0 && (
                    <div className="project-videos" style={{ marginTop: '60px', display: 'flex', flexDirection: 'column', gap: '40px' }} data-aos="fade-up">
                        {project.videos.map((vid, idx) => {
                            const url = vid.url || vid;
                            const isImage = url.match(/\.(jpeg|jpg|gif|png)$/) != null;
                            return (
                                <div key={idx} style={{ 
                                    borderRadius: '16px', 
                                    overflow: 'hidden', 
                                    border: '1px solid var(--border-color)',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                                    background: 'var(--bg-card)'
                                }}>
                                    {isImage ? (
                                        <img 
                                            src={url} 
                                            alt={vid.caption || 'Project Screenshot'} 
                                            style={{ width: '100%', display: 'block', maxHeight: '80vh', objectFit: 'contain', background: '#000' }} 
                                        />
                                    ) : (
                                        <video 
                                            autoPlay 
                                            loop 
                                            muted 
                                            playsInline 
                                            controls
                                            src={url}
                                            style={{ width: '100%', display: 'block', maxHeight: '80vh', objectFit: 'contain', background: '#000' }}
                                        ></video>
                                    )}
                                    {vid.caption && (
                                        <div style={{ padding: '16px 20px', background: 'var(--bg-card)', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: '#94a3b8', fontSize: '1.05rem', fontWeight: 'bold' }}>
                                            {vid.caption}
                                        </div>
                                    )}
                                    {vid.description && (
                                        <div style={{ padding: '0 20px 20px 20px', background: 'var(--bg-card)', textAlign: 'center', color: '#ccc', fontSize: '0.95rem', lineHeight: '1.6', maxWidth: '800px', margin: '0 auto' }}>
                                            {vid.description}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="project-info-grid" style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                    gap: '40px', 
                    marginTop: '80px' 
                }} data-aos="fade-up">
                    
                    <div className="info-card" style={{ background: 'var(--bg-card)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                        <h3 style={{ color: 'var(--primary)', marginBottom: '20px', fontSize: '1.3rem' }}><i className='bx bx-code-alt'></i> Tech Stack</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {project.techStack?.map((tech, idx) => (
                                <span key={idx} style={{ 
                                    background: 'rgba(139, 92, 246, 0.1)', 
                                    color: 'var(--primary)', 
                                    padding: '6px 14px', 
                                    borderRadius: '50px',
                                    fontSize: '0.9rem',
                                    border: '1px solid rgba(139, 92, 246, 0.2)'
                                }}>{tech}</span>
                            ))}
                        </div>
                    </div>

                    <div className="info-card" style={{ background: 'var(--bg-card)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                        <h3 style={{ color: 'var(--primary)', marginBottom: '20px', fontSize: '1.3rem' }}><i className='bx bx-list-ul'></i> Key Features</h3>
                        <ul style={{ listStyleType: 'none', padding: 0 }}>
                            {project.features?.map((feature, idx) => (
                                <li key={idx} style={{ marginBottom: '12px', paddingLeft: '24px', position: 'relative', color: '#ccc' }}>
                                    <i className='bx bx-check' style={{ position: 'absolute', left: 0, top: '4px', color: 'var(--primary)' }}></i>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="info-card" style={{ background: 'var(--bg-card)', padding: '40px', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
                        <h3 style={{ color: 'var(--primary)', marginBottom: '20px', fontSize: '1.3rem' }}><i className='bx bx-user-pin'></i> My Contribution</h3>
                        <p style={{ color: '#ccc', lineHeight: '1.7' }}>{project.contribution}</p>
                        
                        <h3 style={{ color: 'var(--primary)', marginBottom: '15px', marginTop: '30px', fontSize: '1.3rem' }}><i className='bx bx-trophy'></i> Result</h3>
                        <p style={{ color: '#ccc', lineHeight: '1.7' }}>{project.result}</p>
                    </div>
                </div>

                <div style={{ textAlign: 'center', marginTop: '100px', paddingBottom: '40px' }} data-aos="fade-up">
                    <h2 style={{ marginBottom: '30px' }}>Interested in building something like this?</h2>
                    <button onClick={() => { onBack(); setTimeout(() => document.getElementById('contact').scrollIntoView(), 100); }} className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                        Let's Talk <i className='bx bx-right-top-arrow-circle'></i>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ProjectDetail;
