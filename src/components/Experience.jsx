import React from 'react';

const Experience = () => {
    return (
        <section className="education-timeline" id="experience" style={{ marginTop: '50px' }}>
            <h1 className="section-title">Professional Experience <i className='bx bx-briefcase'></i></h1>

            <div className="education-content">
                <div className="timeline-container">
                    <div className="timeline-item" data-aos="fade-right">
                        <div className="timeline-date">Sep – Dec 2025</div>
                        <div className="timeline-content">
                            <h3>Software Developer Intern</h3>
                            <h4>Minion Smart Home Solutions | Chennai</h4>
                            <p>Contributed to full SDLC across 3+ client projects; resolved 15+ production bugs and reduced support ticket backlog by ~30%. Improved deployment turnaround by 20% through cross-functional collaboration.</p>
                        </div>
                    </div>

                    <div className="timeline-item" data-aos="fade-right" data-aos-delay="100">
                        <div className="timeline-date">Feb – Apr 2025</div>
                        <div className="timeline-content">
                            <h3>Backend Developer Intern</h3>
                            <h4>Surfboard Payments India Pvt. Ltd. | Chennai</h4>
                            <p>Built 5+ RESTful APIs (Node.js, Express.js) for auth, payments, and data ops; reduced average API response time by ~25%. Integrated MongoDB with Mongoose ORM; improved code maintainability.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
