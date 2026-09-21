import React from 'react';

const Header = () => {
    return (
        <header>
            <div className="logo-section">
                <i className='bx bx-code-alt'></i> CodeCraft
            </div>
            <ul className="nav-links">
                <li><a href="#home" className="active">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            <a href="#contact" className="hire-btn">
                Hire Me <i className='bx bx-right-top-arrow-circle'></i>
            </a>
        </header>
    );
};

export default Header;
