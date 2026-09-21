import React from 'react';

const Skills = () => {
    const skillCategories = [
        { 
            title: "AI / GenAI", 
            icon: "bx bx-brain", 
            color: "#61DAFB",
            items: "LangChain, OpenAI API, RAG, MCP (Model Context Protocol), Vector Embeddings, Prompt Engineering"
        },
        { 
            title: "Cloud & Infra", 
            icon: "bx bxl-aws", 
            color: "#FF9900",
            items: "AWS — Certified Cloud Practitioner (Valid 2028)"
        },
        { 
            title: "Backend", 
            icon: "bx bx-server", 
            color: "#339933",
            items: "Node.js, Express.js, REST API Design, JWT Authentication, RBAC"
        },
        { 
            title: "Databases", 
            icon: "bx bxl-mongodb", 
            color: "#47A248",
            items: "MongoDB, Firebase, Mongoose ORM, Vector Databases (Pinecone / Chroma)"
        },
        { 
            title: "Languages", 
            icon: "bx bx-code-alt", 
            color: "#F7DF1E",
            items: "JavaScript, Python, Java (Basics)"
        },
        { 
            title: "Tools", 
            icon: "bx bx-wrench", 
            color: "#F05032",
            items: "GitHub, VS Code, API Integration, Client-Server Architecture, SDLC"
        }
    ];

    return (
        <section className="skills-section" id="skills">
            <span className="section-tag">MY SKILLS</span>
            <h2 className="section-title">My Tech Stack</h2>
            
            <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '50px' }}>
                {skillCategories.map((category, index) => (
                    <div className="skill-card" key={index} data-aos="fade-up" data-aos-delay={index * 100} style={{
                        background: 'var(--bg-card)',
                        padding: '30px',
                        borderRadius: '16px',
                        border: '1px solid var(--border-color)',
                        transition: 'transform 0.3s ease',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                            <div style={{ 
                                width: '50px', height: '50px', 
                                borderRadius: '12px', 
                                background: `rgba(255,255,255,0.03)`, 
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: `1px solid ${category.color}40`
                            }}>
                                <i className={category.icon} style={{ color: category.color, fontSize: '1.8rem' }}></i>
                            </div>
                            <h3 style={{ fontSize: '1.3rem', margin: 0, color: 'var(--text-color)' }}>{category.title}</h3>
                        </div>
                        <p style={{ color: '#ccc', lineHeight: '1.7', margin: 0, fontSize: '0.95rem' }}>
                            {category.items}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
