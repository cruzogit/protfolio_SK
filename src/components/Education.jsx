import React from 'react';

const Education = () => {
    return (
        <section className="education-timeline" id="education">
            <h1 className="section-title">Education Journey <i className='bx bxs-graduation'></i></h1>

            <div className="education-content">
                <div className="timeline-container">
                    <div className="timeline-item" data-aos="fade-right">
                        <div className="timeline-date">2022 - 2026</div>
                        <div className="timeline-content">
                            <h3>B.E. in Artificial Intelligence and Data Science</h3>
                            <h4>Prince Dr. K. Vasudevan College of Engineering and Technology, Chennai</h4>
                            <p>CGPA: 8.08 / 10.0</p>
                        </div>
                    </div>
                </div>

                <div className="education-globe">
                    <video autoPlay loop muted playsInline src="videos/glob.mp4"></video>
                </div>
            </div>
        </section>
    );
};

export default Education;
