import React from 'react';

const About = () => {
    return (
        <section className="about" id="about">
            <div className="about-content" data-aos="fade-right">
                <span className="section-tag">ABOUT ME</span>
                <h2 className="section-title">
                    Bridging AI capabilities with scalable architecture
                </h2>
                <p className="about-desc">
                    I'm a Software Engineer with hands-on experience designing RAG pipelines, MCP-based agentic systems, and production LLM integrations. I've delivered 25–35% improvements in AI answer relevance via semantic retrieval. I specialize in bridging AI capabilities with scalable backend architecture for real-world workflows.
                </p>
                <a href="#contact" className="btn-outline" style={{ display: 'inline-flex', width: 'auto' }}>
                    Let's Connect <i className='bx bx-user'></i>
                </a>
            </div>
            
            <div className="about-details" data-aos="fade-left" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '30px' }}>
                <div className="timeline-section">
                    <h3 style={{ color: 'var(--primary)', marginBottom: '15px', fontSize: '1.2rem' }}>Work Experience</h3>
                    
                    <div className="timeline-item" style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '20px', position: 'relative', marginBottom: '20px' }}>
                        <div style={{ position: 'absolute', left: '-6px', top: '5px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Software Developer Intern</h4>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '8px' }}>Minion Smart Home Solutions | Sep 2025 - Dec 2025</span>
                        <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Contributed to full SDLC across 3+ client projects. Resolved 15+ production bugs and improved deployment turnaround by 20%.</p>
                    </div>

                    <div className="timeline-item" style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '20px', position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '-6px', top: '5px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Backend Developer Intern</h4>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '8px' }}>Surfboard Payments India | Feb 2025 - Apr 2025</span>
                        <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Built 5+ RESTful APIs (Node.js) reducing average response time by ~25%. Integrated MongoDB with Mongoose ORM.</p>
                    </div>
                </div>

                <div className="timeline-section">
                    <h3 style={{ color: 'var(--primary)', marginBottom: '15px', fontSize: '1.2rem' }}>Education & Certifications</h3>
                    
                    <div className="timeline-item" style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '20px', position: 'relative', marginBottom: '15px' }}>
                        <div style={{ position: 'absolute', left: '-6px', top: '5px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>B.E. AI & Data Science (CGPA: 8.08)</h4>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block' }}>Prince Dr. K. Vasudevan College | 2022 - 2026</span>
                    </div>

                    <div className="timeline-item" style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '20px', position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '-6px', top: '5px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>AWS Certified Cloud Practitioner</h4>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block' }}>Amazon Web Services | Valid till 2028</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
