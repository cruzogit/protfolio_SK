import React from 'react';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-content" data-aos="fade-right">
                <span className="section-tag">AI ENGINEER & FULL-STACK DEVELOPER</span>
                <h1 className="hero-title">
                    Hi, I'm <span className="highlight">Sunil</span><br />
                    I build AI-driven digital experiences.
                </h1>
                <p className="hero-desc">
                    Software Engineer with hands-on experience designing RAG pipelines, MCP-based agentic systems, and production LLM integrations. AWS Certified Cloud Practitioner.
                </p>
                <div className="hero-buttons">
                    <a href="#projects" className="btn-primary">
                        View My Work <i className='bx bx-right-top-arrow-circle'></i>
                    </a>
                    <a href="/Sunil_Kumar_Resume.pdf" download="Sunil_Kumar_Resume.pdf" className="btn-outline">
                        Download CV <i className='bx bx-download'></i>
                    </a>
                </div>
                <div className="hero-tech">
                    <span>Technologies</span>
                    <i className='bx bxl-python' style={{color: '#3776AB'}}></i>
                    <i className='bx bxl-nodejs' style={{color: '#339933'}}></i>
                    <i className='bx bxl-mongodb' style={{color: '#47A248'}}></i>
                    <i className='bx bxl-aws' style={{color: '#FF9900'}}></i>
                    <i className='bx bxl-react' style={{color: '#61DAFB'}}></i>
                </div>
            </div>
            
            <div className="hero-visual" data-aos="fade-left" data-aos-delay="200" style={{ display: 'flex', justifyContent: 'flex-end', position: 'relative' }}>
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    src="videos/glob.mp4"
                    style={{
                        maxWidth: '450px',
                        width: '100%',
                        filter: 'drop-shadow(0 0 30px rgba(139, 92, 246, 0.3))',
                        WebkitMaskImage: 'radial-gradient(closest-side, white 80%, transparent 100%)',
                        maskImage: 'radial-gradient(closest-side, white 80%, transparent 100%)',
                        mixBlendMode: 'screen'
                    }}
                ></video>
            </div>
        </section>
    );
};

export default Hero;
