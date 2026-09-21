import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './index.css';

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 50
    });
  }, []);

  return (
    <div className="container">
      <video className="back-vid" autoPlay loop muted playsInline src="videos/galaxy.mp4"></video>

      {selectedProject ? (
        <ProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} />
      ) : (
        <>
          <Header />
          <Hero />
          <About />
          <Skills />
          <Projects onSelectProject={setSelectedProject} />
          <Contact />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
