import React, { useRef, useState, useEffect } from 'react';

const Projects = ({ onSelectProject }) => {
    const scrollRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        if (isHovered) return;
        let animationFrameId;
        
        const scrollStep = () => {
            if (scrollRef.current) {
                scrollRef.current.scrollLeft += 1; // 1px per frame for smooth scroll
                
                // Reset to start perfectly when we reach exactly half the scrollWidth
                if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth / 2) {
                    scrollRef.current.scrollLeft = 0;
                }
            }
            animationFrameId = requestAnimationFrame(scrollStep);
        };

        animationFrameId = requestAnimationFrame(scrollStep);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isHovered]);

    const projects = [
        {
            num: "01",
            title: "Spine360 Admin (Hamsa)",
            desc: "A modern, responsive healthcare administrative platform for managing the end-to-end patient lifecycle, treatments, and workflows.",
            role: "Full-Stack Developer",
            overview: "A comprehensive, role-based administrative web application designed to manage the end-to-end patient lifecycle for spine health and wellness programs. It solves the problem of coordinating treatments, assessments, and progress tracking between patients, therapists, and coordinators by centralizing data into a unified, secure platform.",
            techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion", "Recharts", "Leaflet", "Razorpay"],
            features: [
                "Role-based access controls for Admins, Coordinators, and Therapists",
                "Real-time database integration with Supabase",
                "Interactive data dashboards & charting with Recharts",
                "Interactive map-based tracking using Leaflet",
                "Form submissions & spine score assessments",
                "Dynamic content management (Markdown/Rich Text modules)"
            ],
            contribution: "Designed and developed the web application architecture, user interface, frontend functionality, backend/database integration, and implemented the specialized clinical and payment workflows.",
            result: "A scalable, responsive administrative platform designed to provide a smooth operational experience while allowing the clinical team to track, assign, and manage patient treatments and progress efficiently.",
            videos: [
                { url: "videos/spine360_3.mp4", caption: "Home Page and Patient Login/Signup", description: "The platform begins with a welcoming landing page that smoothly guides new patients through a secure registration and onboarding process." },
                { url: "videos/spine360_1.mp4", caption: "User Dashboard & User Progress", description: "Once logged in, patients access their personal dashboard. This hub visually tracks their recovery progress, upcoming therapist appointments, and assigned wellness exercises." },
                { url: "videos/spine360_2.mp4", caption: "Patient Management & Role-based Access", description: "From the clinical side, administrators and therapists use a robust management interface to review patient assessments, adjust treatment plans, and securely manage medical records." }
            ],
            vid: "videos/spine360_3.mp4", // thumbnail preview
            link: "#"
        },
        {
            num: "02",
            title: "VStyles Spa & Salon System",
            desc: "A modern full-stack web application built to streamline operations for spa and salon businesses.",
            role: "Full-Stack Developer",
            overview: "A comprehensive web-based salon and spa management system designed to streamline daily operational workflows, replace manual record-keeping, and give salon management centralized real-time control over revenue, appointments, billing, staff, and customer data.",
            techStack: ["React", "JavaScript", "HTML", "CSS", "Vercel"],
            features: [
                "Real-time Analytics Dashboard: Live updating graphs for sales, revenue sources, and daily clients.",
                "Point of Sale & Billing: Quick bill generation, itemized billing, receipt printing.",
                "Appointment Management: Log and manage walk-in, phone, and online appointments.",
                "Customer & Staff CRM: Centralized database detailing visit history and performance tracking.",
                "Expense Management: Categorized logging of operational expenses."
            ],
            contribution: "Designed, developed, and deployed the full-stack web application from end to end. Built the UI components in React, integrated real-time state management for sales/billing operations, and implemented data visualization charts.",
            result: "A centralized business management platform that automates appointment tracking, POS billing, staff sales monitoring, and expense handling for VStyles Spa & Salon, significantly reducing administrative overhead.",
            videos: [
                { url: "videos/vstyles.mp4", caption: "VStyles Spa & Salon Complete Management Workflow", description: "This end-to-end walkthrough demonstrates how salon staff can effortlessly log new walk-in appointments, generate itemized point-of-sale bills, and instantly view daily revenue charts on their analytics dashboard." }
            ],
            vid: "videos/vstyles.mp4",
            link: "#"
        },
        {
            num: "03",
            title: "Chennai Monsoon Analytics",
            desc: "Interactive Power BI dashboard analyzing historical rainfall, flood levels, and damage costs.",
            role: "Data Analyst / BI Developer",
            overview: "An interactive Power BI dashboard analyzing historical rainfall, flood levels, and damage costs during the Chennai monsoons. The project visualizes meteorological data, affected population metrics, and geographic damage distribution to provide actionable insights for disaster management and urban planning.",
            techStack: ["Power BI", "Data Modeling", "DAX", "Data Visualization"],
            features: [
                "Comprehensive Visualizations: Scatter plots for rainfall vs flood levels and funnel charts for flood metrics.",
                "Geographic Mapping: Interactive map highlighting damage costs across districts like Chennai and Tiruvallur.",
                "Key Performance Indicators: High-level metric cards tracking average rainfall and maximum affected populations.",
                "Interactive Filtering: Slicers for granular data exploration by month and weather station."
            ],
            contribution: "Designed and developed the complete Power BI dashboard. Cleaned and modeled the meteorological datasets, created DAX measures for KPI calculations, and built an intuitive, interactive visualization layout.",
            result: "Delivered a cohesive visual narrative that effectively communicates complex climate and damage data, enabling stakeholders to quickly grasp the impact of monsoon flooding across different districts.",
            videos: [
                { url: "videos/chennai-monsoon.mp4", caption: "Chennai's Monsoon Story Dashboard", description: "The user flow centers around an interactive data experience. Stakeholders can use the map and timeline slicers to filter historical monsoon data, instantly updating the KPIs and charts to reveal actionable insights about flood damage and affected areas." }
            ],
            vid: "videos/chennai-monsoon.mp4",
            link: "#"
        },
        {
            num: "04",
            title: "Instagram Sentiment Analyzer",
            desc: "NLP-powered web application to extract, classify, and visualize Instagram emotion trends.",
            role: "Machine Learning Engineer",
            overview: "A specialized web application that processes Instagram comments and utilizes Natural Language Processing (NLP) to classify public sentiment. The system provides real-time visualizations of emotion trends and sentiment patterns, offering valuable insights for brand monitoring and audience engagement.",
            techStack: ["Python", "Flask", "NLP", "Machine Learning"],
            features: [
                "Data Processing: Seamlessly processes and cleans raw text data from Instagram comments.",
                "Sentiment Classification: Leverages NLP models to accurately classify text into distinct emotional categories.",
                "Real-time Visualization: Generates interactive charts to identify sentiment trends at a glance.",
                "Flask Web Interface: Lightweight and efficient web application built with Streamlit/Flask for easy user interaction."
            ],
            contribution: "Developed the core NLP pipeline for sentiment classification and built the web interface. Integrated data visualization to present the analyzed metrics intuitively to the end user.",
            result: "Delivered a functional sentiment analysis tool that allows users to rapidly gauge audience reception and emotion metrics on social media content.",
            videos: [
                { url: "videos/project3.mp4", caption: "Instagram Sentiment Analysis Interface", description: "Users begin by inputting an Instagram post URL or uploading raw comment data. The NLP pipeline then processes the text in real-time, outputting dynamic visualizations that categorize the public's emotional response and overall sentiment trends." }
            ],
            vid: "videos/project3.mp4",
            link: "#"
        },
        {
            num: "05",
            title: "Minion MatrixX CRM",
            desc: "A comprehensive CRM and ERP platform managing end-to-end sales, project execution, procurement, and workforce operations.",
            role: "Full-Stack Developer",
            overview: "A custom-built Customer Relationship Management (CRM) and Enterprise Resource Planning (ERP) web application tailored for Minion Smart Home Solutions. It centralizes the complete business lifecycle—from initial lead logging and quotation, to project execution, vendor procurement, and final staff payroll—ensuring seamless operational control across all departments.",
            techStack: ["React", "Node.js", "Firebase", "Firestore", "Material UI"],
            features: [
                "Sales & Lead Workflow: End-to-end tracking from initial leads and quotes to sales orders and final invoicing.",
                "Project & Task Operations: Complete oversight of daily staff tasks, site supervising, and major project milestones.",
                "Procurement & Inventory: Centralized product catalog management paired with vendor purchase orders and expense tracking.",
                "HR & Workforce Payroll: Automated labor attendance logging and complex project-based incentive calculations.",
                "Role-Based Security: Strict RBAC separating Admin and Staff permissions for secure Firestore data read/write access."
            ],
            contribution: "Architected and developed the full-stack ERP system from scratch. Designed complex Firestore database schemas to interlink 6 major operational modules and implemented the secure role-based access control system.",
            result: "Unified fragmented business processes into a single platform, automating payroll calculations, streamlining vendor procurement, and providing real-time visibility into project profitability.",
            videos: [
                { url: "videos/crm-system.mp4", caption: "Minion Smart Home CRM Interface", description: "A high-level overview of the entire CRM platform, demonstrating the seamless navigation between sales pipelines, client data, and installation schedules." },
                { url: "images/crm-login.png", caption: "Secure Administrator Login", description: "The user journey begins with a highly secure, role-based authentication portal. Staff and administrators log in to access personalized dashboards tailored to their specific permissions." },
                { url: "images/crm-dashboard.png", caption: "Real-time Operations Dashboard", description: "Upon login, users are greeted by the main dashboard. This acts as the central hub, displaying real-time financial metrics, active project counts, and pending payment alerts to keep the team informed at a glance." },
                { url: "images/crm-products.png", caption: "Product & Category Management", description: "Administrators can seamlessly manage the smart home product catalog. This interactive flowchart allows for organizing items into categories like Flooring, Automation, and Lighting, ensuring sales reps always quote the latest inventory." },
                { url: "images/crm-tasks.png", caption: "Task & Ticket Management", description: "The operations flow relies heavily on the Task Management module. Here, incoming leads and post-installation support tickets are assigned to specific staff members with strict deadlines to ensure zero missed follow-ups." },
                { url: "images/crm-chat.png", caption: "Internal Staff Communication Hub", description: "To reduce reliance on external messaging apps, the CRM features a built-in chat system. This allows team members to discuss specific client installations and share updates instantly within the platform." },
                { url: "images/crm-notifications.png", caption: "Live Notification System", description: "The flow is tied together with a live notification center. Whether a new site visit is requested or a task is overdue, the system instantly alerts the relevant staff member, keeping the entire pipeline moving efficiently." },
                { url: "videos/crm-system-part2.mp4", caption: "Leads Management", description: "A deep dive into how new inquiries are logged, tracked, and converted into active projects." },
                { url: "videos/crm-system-part3.mp4", caption: "Task Management", description: "An interactive walkthrough of the drag-and-drop task assignment and completion process." }
            ],
            vid: "videos/crm-system.mp4",
            link: "#"
        }
    ];

    return (
        <section id="projects">
            <span className="section-tag" data-aos="fade-up">PORTFOLIO</span>
            <h2 className="section-title" data-aos="fade-up" data-aos-delay="100">Featured Projects</h2>
            
            <div className="projects-carousel-container" style={{ position: 'relative' }}>
                <div 
                    className="projects-grid" 
                    ref={scrollRef}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {[...projects, ...projects].map((project, index) => (
                        <div className="project-card" key={index} data-aos="fade-up" data-aos-delay={(index % projects.length) * 100}>
                            <div className="project-thumb">
                                <span className="project-badge">{project.num}</span>
                                <video 
                                    src={project.vid} 
                                    autoPlay 
                                    loop 
                                    muted 
                                    playsInline 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                ></video>
                            </div>
                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p>{project.desc}</p>
                                {project.videos ? (
                                    <button 
                                        onClick={(e) => { e.preventDefault(); onSelectProject(project); }} 
                                        className="project-link" 
                                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'inherit' }}
                                    >
                                        View Case Study <i className='bx bx-right-top-arrow-circle'></i>
                                    </button>
                                ) : (
                                    <a href={project.link} className="project-link">
                                        View Project <i className='bx bx-right-top-arrow-circle'></i>
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
