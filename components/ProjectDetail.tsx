import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Target, Zap, Trophy, Maximize2 } from 'lucide-react';
import { Project } from '../types';
import Button from './Button';
import Marquee from './Marquee';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
  onNext: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onClose, onNext }) => {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

  return (
    <motion.div 
      className="bg-void min-h-screen relative z-50 text-white overflow-x-hidden w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Sticky Header */}
      <div className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-6 py-4 md:py-6 mix-blend-difference">
        <button 
          onClick={onClose}
          className="flex items-center gap-2 font-mono text-xs font-bold uppercase hover:text-inferno transition-colors group"
        >
          <div className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-inferno group-hover:border-inferno group-hover:text-void transition-all">
            <ArrowLeft size={14} />
          </div>
          <span className="bg-void/10 backdrop-blur-md px-2 py-1 rounded">Abort Mission</span>
        </button>

        <div className="font-mono text-xs uppercase tracking-widest hidden md:block">
          Case File: #{project.id.padStart(3, '0')}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:h-[80vh] w-full overflow-hidden flex items-end pb-12">
        <div className="absolute inset-0">
          <img 
            src={project.imageUrl} 
            alt={project.title} 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />
          <div className="absolute inset-0 bg-inferno/10 mix-blend-overlay" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-full"
          >
            <div className="flex flex-wrap gap-2 md:gap-4 mb-4 md:mb-6">
              {project.services?.map((service, i) => (
                <span key={i} className="px-2 py-1 md:px-3 md:py-1 border border-acid/50 text-acid font-mono text-[10px] md:text-xs uppercase rounded-full bg-acid/5 backdrop-blur-sm whitespace-nowrap">
                  {service}
                </span>
              ))}
            </div>
            {/* Adjusted typography for responsiveness and stability */}
            <h1 className="font-display font-black text-[15vw] md:text-[12vw] leading-[0.8] uppercase tracking-tighter text-white mix-blend-normal break-words w-full hyphens-auto">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Marquee Divider */}
      <div className="w-full overflow-hidden">
        <Marquee text="CONFIDENTIAL /// EYES ONLY /// " direction="right" className="bg-inferno text-void border-none -rotate-1 scale-105" speed={40} />
      </div>

      {/* Content Grid */}
      <section className="py-16 md:py-24 container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-12 md:gap-24">
          
          {/* Left Column: Metadata */}
          <div className="lg:col-span-4 space-y-12">
            <motion.div 
              className="p-6 border border-white/10 bg-white/5 backdrop-blur w-full"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-mono text-inferno uppercase tracking-widest text-sm mb-6 border-b border-white/10 pb-2">Mission Data</h3>
              
              <div className="space-y-6">
                <div className="break-words">
                  <span className="block text-xs font-mono text-white/40 uppercase mb-1">Client</span>
                  <span className="font-display font-bold text-lg md:text-xl">{project.client}</span>
                </div>
                <div>
                  <span className="block text-xs font-mono text-white/40 uppercase mb-1">Year</span>
                  <span className="font-display font-bold text-lg md:text-xl">{project.year}</span>
                </div>
                <div>
                  <span className="block text-xs font-mono text-white/40 uppercase mb-1">Status</span>
                  <span className={`font-mono text-sm px-2 py-0.5 rounded inline-block ${project.status === 'LIVE' ? 'bg-acid text-void' : 'bg-white/20'}`}>
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <Button variant="outline" className="w-full text-xs py-3" onClick={() => window.open(project.imageUrl, '_blank')}>
                   Launch Site <ArrowUpRight size={14} className="ml-2" />
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-8 space-y-12 md:space-y-16">
            
            {/* Challenge */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-4">
                <Target className="text-inferno flex-shrink-0" size={32} />
                <h2 className="font-display font-black text-3xl md:text-5xl uppercase break-words">The Target</h2>
              </div>
              <p className="font-mono text-base md:text-xl text-white/70 leading-relaxed pl-4 md:pl-12 border-l-2 border-white/10">
                {project.challenge}
              </p>
            </motion.div>

            {/* Solution */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
               <div className="flex items-center gap-4 mb-4">
                <Zap className="text-acid flex-shrink-0" size={32} />
                <h2 className="font-display font-black text-3xl md:text-5xl uppercase break-words">The Strike</h2>
              </div>
              <p className="font-mono text-base md:text-xl text-white/70 leading-relaxed pl-4 md:pl-12 border-l-2 border-acid/30">
                {project.solution}
              </p>
            </motion.div>

             {/* Result */}
             <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
               <div className="flex items-center gap-4 mb-4">
                <Trophy className="text-electric flex-shrink-0" size={32} />
                <h2 className="font-display font-black text-3xl md:text-5xl uppercase break-words">The Aftermath</h2>
              </div>
              <p className="font-mono text-base md:text-xl text-white/70 leading-relaxed pl-4 md:pl-12 border-l-2 border-electric/30">
                {project.result}
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 bg-concrete border-y border-white/10 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
           {/* Adjusted size for mobile and ensured stability */}
           <h3 className="font-display font-black text-5xl md:text-9xl uppercase text-white/5 mb-[-20px] md:mb-[-40px] relative z-0 select-none break-words">Evidence</h3>
           <div className="grid md:grid-cols-2 gap-4 relative z-10">
             {project.gallery?.map((img, i) => (
               <motion.div 
                 key={i} 
                 className={`relative group overflow-hidden ${i === 2 ? 'md:col-span-2 aspect-[2/1]' : 'aspect-square'}`}
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.2 }}
               >
                 <img src={img} alt="Project detail" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                 <div className="absolute inset-0 bg-inferno/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
                 <div className="absolute top-4 right-4 bg-void/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                   <Maximize2 size={20} className="text-white" />
                 </div>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="py-32 flex justify-center bg-void px-4 overflow-hidden">
        <div className="text-center group cursor-pointer max-w-full" onClick={onNext}>
          <p className="font-mono text-white/40 text-sm tracking-[0.5em] uppercase mb-4 group-hover:text-acid transition-colors">Next Target</p>
          <h2 className="font-display font-black text-4xl md:text-6xl lg:text-8xl uppercase text-white group-hover:text-stroke-inferno group-hover:text-transparent transition-all duration-300 break-words flex flex-col md:block items-center">
            Proceed <ArrowLeft className="inline rotate-180 md:ml-4 mt-4 md:mt-0 group-hover:translate-x-4 transition-transform flex-shrink-0" size={60} />
          </h2>
        </div>
      </section>

    </motion.div>
  );
};

export default ProjectDetail;