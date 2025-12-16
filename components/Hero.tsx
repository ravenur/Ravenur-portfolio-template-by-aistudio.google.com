import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-32 flex flex-col justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-inferno/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-electric/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="font-mono text-acid text-sm mb-4 tracking-[0.2em] uppercase flex items-center gap-3">
             <span className="w-2 h-2 bg-acid animate-pulse"></span>
             System: Operational
          </div>
          
          <div className="max-w-full overflow-hidden">
            <h1 className="font-display font-black text-[11vw] leading-[0.85] tracking-tighter uppercase text-white mix-blend-lighten break-words whitespace-normal">
              Design <br />
              <span className="text-transparent bg-clip-text bg-heatmap bg-300% animate-gradient">
                Inferno
              </span>
            </h1>
          </div>
          
          <div className="mt-8 md:mt-12 grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-5">
              <p className="font-mono text-white/70 text-sm md:text-base leading-relaxed">
                <motion.span
                  className="inline-block cursor-help"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ 
                    opacity: 1,
                    color: "#FF3B00",
                    textShadow: "0 0 10px rgba(255, 59, 0, 0.8)",
                    scale: 1.02,
                  }}
                >
                  [ERROR 404]: BORING BRANDS NOT FOUND.
                </motion.span>
                <br/>
                WE BUILD IDENTITIES THAT RIOT.
              </p>
            </div>
            <div className="md:col-span-7 flex flex-col md:items-end">
              <div className="inline-block p-4 border border-white/20 bg-white/5 backdrop-blur-sm group hover:border-inferno/50 transition-colors">
                <p className="font-display font-bold text-xl md:text-2xl uppercase group-hover:text-white transition-colors">
                  Strategic Artistry for <br/>
                  the <span className="text-inferno bg-white/10 px-1 group-hover:bg-inferno group-hover:text-void transition-all">Unapologetic.</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Left Navigation CTA - Taking New Clients */}
      <motion.div 
        className="absolute bottom-2 left-6 md:bottom-2 md:left-12 z-30"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div 
          onClick={() => document.getElementById('war-room')?.scrollIntoView({ behavior: 'smooth' })}
          className="group flex items-center gap-4 cursor-pointer"
        >
          {/* Button Circle */}
          <motion.div 
            className="w-16 h-16 md:w-20 md:h-20 border border-acid/30 bg-void/50 backdrop-blur rounded-full flex items-center justify-center text-acid group-hover:bg-acid group-hover:text-void group-hover:border-acid transition-all duration-300 relative shadow-[0_0_20px_rgba(204,255,0,0.1)] group-hover:shadow-[0_0_30px_rgba(204,255,0,0.4)]"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="absolute inset-0 rounded-full border border-dashed border-acid/20 animate-spin-slow group-hover:border-void/30"></div>
            <ArrowDown size={28} className="group-hover:animate-bounce" />
          </motion.div>

          {/* Text Label */}
          <div className="flex flex-col">
            <div className="font-mono text-[10px] md:text-xs font-bold text-acid tracking-widest uppercase flex items-center gap-2 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse shadow-[0_0_8px_#CCFF00]" />
              Status: Open
            </div>
            <div className="font-display font-bold text-white text-sm md:text-base uppercase tracking-wider group-hover:text-acid transition-colors">
              Taking New Clients
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;