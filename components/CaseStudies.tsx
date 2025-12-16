import React from 'react';
import { Project } from '../types';
import { projects } from '../data'; // Import from centralized data
import { ArrowUpRight } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

interface CaseStudiesProps {
  onProjectSelect: (project: Project) => void;
}

const CaseStudies: React.FC<CaseStudiesProps> = ({ onProjectSelect }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="cases" className="py-24 bg-void">
      <div className="container mx-auto px-6">
         <motion.div 
           className="flex flex-wrap items-end justify-between mb-16 gap-8"
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, amount: 0.5 }}
           transition={{ duration: 0.6 }}
         >
            <div>
              <motion.h2 
                className="font-display font-black text-5xl md:text-7xl uppercase text-white cursor-default"
                style={{ WebkitBackgroundClip: 'text', backgroundClip: 'text' }}
                whileHover={{ 
                  backgroundImage: 'linear-gradient(to right, #FF3B00, #FF0099, #FF3B00)',
                  color: 'transparent',
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
              >
                Case Files
              </motion.h2>
              <span className="text-inferno font-mono mt-2 block tracking-widest">// SELECTED WORKS</span>
            </div>
            <div className="font-mono text-xs text-right text-white/40">
              [ARCHIVE]: SELECTED WORKS 2023-2025<br/>
              ALL RIGHTS RESERVED.
            </div>
         </motion.div>

         <motion.div 
           className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
           variants={containerVariants}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, amount: 0.1 }}
         >
            {projects.map((project) => (
              <motion.div 
                key={project.id} 
                variants={itemVariants} 
                className="group cursor-pointer"
                onClick={() => onProjectSelect(project)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-concrete border border-white/10 mb-4">
                  <div className="absolute top-4 right-4 z-20 pointer-events-none">
                     <span className={`px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider ${project.status === 'LIVE' ? 'bg-acid text-void' : 'bg-white/20 text-white'}`}>
                        {project.status}
                     </span>
                  </div>
                  
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:rotate-2 grayscale group-hover:grayscale-0"
                  />
                  
                  {/* Enhanced Overlay - Inferno Color Mix */}
                  <div className="absolute inset-0 bg-inferno/40 opacity-0 group-hover:opacity-100 transition-all duration-500 mix-blend-hard-light" />
                  
                  {/* Icon Button - Acid Color */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-20 h-20 rounded-full bg-acid text-void flex items-center justify-center transform translate-y-10 group-hover:translate-y-0 transition-all duration-500 cubic-bezier(0.19, 1, 0.22, 1) shadow-[0_0_30px_rgba(204,255,0,0.5)]">
                      <ArrowUpRight size={36} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </div>
                  </div>
                </div>

                {/* Text Info */}
                <div className="flex justify-between items-start border-t border-white/10 pt-4 group-hover:border-inferno transition-colors duration-300">
                   <div>
                      <h3 className="font-display font-bold text-2xl uppercase mb-1 flex items-center gap-2 group-hover:text-inferno transition-colors">
                        {project.title}
                        <span className="text-xs font-mono text-white/40 border border-white/20 px-1 rounded group-hover:border-inferno/50 group-hover:text-inferno/50 transition-colors">TM</span>
                      </h3>
                      <p className="font-mono text-xs text-white/60 uppercase tracking-wide group-hover:text-white/80">
                        {project.category}
                      </p>
                   </div>
                </div>
              </motion.div>
            ))}
         </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;