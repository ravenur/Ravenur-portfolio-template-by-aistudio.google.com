import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import WarRoom from './components/WarRoom';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
import Testimonials from './components/Testimonials';
import CustomCursor from './components/CustomCursor';
import ProjectDetail from './components/ProjectDetail';
import { Project } from './types';
import { projects } from './data';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % projects.length;
    setSelectedProject(projects[nextIndex]);
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-void min-h-screen text-white selection:bg-inferno selection:text-void cursor-none">
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {selectedProject ? (
          <ProjectDetail 
            key="project-detail"
            project={selectedProject} 
            onClose={() => setSelectedProject(null)}
            onNext={handleNextProject}
          />
        ) : (
          <div key="landing-page">
            <Navbar />
            
            <main>
              <Hero />
              
              <Marquee 
                text="IGNITE YOUR BRAND /// EMBODY YOUR TRUTH" 
                direction="left" 
                className="rotate-2 md:rotate-1 my-12 md:my-24 scale-110 border-acid/50 bg-acid text-void"
                speed={30}
              />

              <About />

              <Services />
              
              <Testimonials />

              <CaseStudies onProjectSelect={setSelectedProject} />
              
              <Marquee 
                text="STRATEGIC ARTISTRY /// UNFILTERED STRATEGY" 
                direction="right" 
                className="border-t border-b border-white/10 bg-transparent text-white/20"
              />

              <WarRoom />
            </main>

            <Footer />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;