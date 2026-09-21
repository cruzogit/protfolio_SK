import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-copyright">
                &copy; {new Date().getFullYear()} Sunil Kumar. All rights reserved.
            </div>
            <div className="social-links">
                <a href="https://github.com/sunilportfolio" target="_blank" rel="noopener noreferrer"><i className='bx bxl-github'></i></a>
                <a href="https://linkedin.com/in/sunil-kumar-672444257" target="_blank" rel="noopener noreferrer"><i className='bx bxl-linkedin'></i></a>
                <a href="https://www.instagram.com/sunileyyy_/" target="_blank" rel="noopener noreferrer"><i className='bx bxl-instagram'></i></a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sunilkumar1922005@gmail.com" target="_blank" rel="noopener noreferrer"><i className='bx bx-envelope'></i></a>
            </div>
            <div className="footer-credit">
                Made with <i className='bx bxs-heart' style={{color: 'red'}}></i> by Sunil
            </div>
        </footer>
    );
};

export default Footer;
