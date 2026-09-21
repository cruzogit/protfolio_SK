import React, { useState } from 'react';

const Contact = () => {
    const [showOptions, setShowOptions] = useState(false);

    return (
        <section id="contact" style={{ paddingBottom: '20px' }}>
            <div className="contact-cta" data-aos="fade-up">
                <div className="contact-text" style={{ flex: 1, paddingRight: '40px' }}>
                    <span className="section-tag">LET'S WORK TOGETHER</span>
                    <h2>Have a project in mind?</h2>
                    <p style={{ marginBottom: '25px' }}>I'm always open to discussing new projects and opportunities. Let's create something amazing together!</p>
                    
                    {!showOptions ? (
                        <button onClick={() => setShowOptions(true)} className="btn-primary" style={{ display: 'inline-flex', padding: '16px 32px', fontSize: '1.05rem', width: 'max-content', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                            Get In Touch <i className='bx bx-right-top-arrow-circle'></i>
                        </button>
                    ) : (
                        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sunilkumar1922005@gmail.com" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: 'inline-flex', padding: '16px 24px', fontSize: '1rem', width: 'max-content' }}>
                                <i className='bx bx-envelope' style={{ marginRight: '8px', fontSize: '1.2rem' }}></i> Email
                            </a>
                            <a href="https://wa.me/919952996354" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ display: 'inline-flex', padding: '16px 24px', fontSize: '1rem', width: 'max-content', borderColor: '#25D366', color: '#25D366' }}>
                                <i className='bx bxl-whatsapp' style={{ marginRight: '8px', fontSize: '1.2rem' }}></i> WhatsApp
                            </a>
                        </div>
                    )}
                    <div className="social-links" style={{ marginTop: '30px', justifyContent: 'flex-start', gap: '20px' }}>
                        <a href="https://github.com/sunilportfolio" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.8rem' }}><i className='bx bxl-github'></i></a>
                        <a href="https://linkedin.com/in/sunil-kumar-672444257" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.8rem' }}><i className='bx bxl-linkedin'></i></a>
                        <a href="https://www.instagram.com/sunileyyy_/" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.8rem' }}><i className='bx bxl-instagram'></i></a>
                        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sunilkumar1922005@gmail.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.8rem' }}><i className='bx bx-envelope'></i></a>
                    </div>
                </div>
                <div className="contact-visual" style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative' }}>
                    <div className="hero-circle" style={{ width: '350px', height: '350px' }}></div>
                    <img src="images/new_profile.png" alt="Sunil Kumar" className="hero-image" style={{ 
                        maxWidth: '350px',
                        WebkitMaskImage: 'radial-gradient(closest-side, white 75%, transparent 100%)',
                        maskImage: 'radial-gradient(closest-side, white 75%, transparent 100%)'
                    }} />
                    <div className="code-snippet" style={{ left: '50%', transform: 'translateX(-50%)', bottom: '-40px' }}>
                        <span className="keyword">const</span> <span className="variable">contact</span> = {'{'} <br />
                        &nbsp;&nbsp;email: <span className="string">"sunilkumar1922005@gmail.com"</span>, <br />
                        &nbsp;&nbsp;status: <span className="string">"Available for Hire"</span> <br />
                        {'}'};
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
