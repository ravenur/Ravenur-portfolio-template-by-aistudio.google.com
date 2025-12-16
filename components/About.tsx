import React from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, Zap, Eye, Crosshair } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-void relative overflow-hidden">
      {/* Decorative blurred blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-electric/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-plasma/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Identity / Profile Abstract */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div 
              className="relative aspect-[4/5] bg-concrete border border-white/10 p-2 group"
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-acid -translate-x-1 -translate-y-1 transition-all group-hover:translate-x-0 group-hover:translate-y-0" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-acid translate-x-1 translate-y-1 transition-all group-hover:translate-x-0 group-hover:translate-y-0" />

              {/* Inner Image/Graphic Area */}
              <div className="w-full h-full bg-void relative overflow-hidden flex flex-col justify-between p-6">
                 {/* "Image" representation using Typography and Graphics */}
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 to-transparent animate-pulse" />
                 
                 <div className="flex justify-between items-start">
                    <Fingerprint className="text-white/50 w-12 h-12" strokeWidth={1} />
                    <span className="font-mono text-[10px] text-acid border border-acid px-2 py-0.5 rounded-full animate-pulse">
                      LIVE
                    </span>
                 </div>

                 <div className="relative z-10">
                   <h3 className="font-display font-black text-6xl md:text-7xl uppercase leading-[0.85] text-white mix-blend-difference mb-2">
                     Rvn<br/>Ur.
                   </h3>
                   <div className="h-1 w-24 bg-inferno mb-4" />
                   <p className="font-mono text-xs text-white/60">
                     ORIGIN: UNKNOWN<br/>
                     CLASS: ARCHITECT<br/>
                     STATUS: ROGUE
                   </p>
                 </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Text Content */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
            >
               <h2 className="font-display font-black text-5xl md:text-7xl uppercase mb-8">
                 The <span className="text-outline-white text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Glitch</span> in <br/>
                 The System
               </h2>
               
               <div className="font-mono text-lg md:text-xl leading-relaxed text-white/80 mb-8 space-y-6">
                 <p>
                   I'm <span className="text-acid font-bold">Ravenur</span>. I don't believe in "safe" design. Safe is invisible. Safe is dead.
                 </p>
                 <p>
                   In a digital landscape drowning in templates and beige aesthetics, I function as a visual pyromaniac. I strip brands down to their raw core and rebuild them with high-voltage strategy and unapologetic visuals.
                 </p>
                 <p>
                   My philosophy? <span className="bg-inferno text-void px-1 font-bold">Chaos with purpose.</span> Whether it's a rebrand or a launch, we aren't just making it look pretty. We're making it impossible to ignore.
                 </p>
               </div>

               {/* Stats / Skills Grid */}
               <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                  <div className="flex flex-col gap-2">
                     <Zap size={24} className="text-acid" />
                     <span className="font-display font-bold text-xl uppercase">Fast</span>
                     <span className="font-mono text-[10px] text-white/50">NO FLUFF. PURE SPEED.</span>
                  </div>
                  <div className="flex flex-col gap-2">
                     <Eye size={24} className="text-inferno" />
                     <span className="font-display font-bold text-xl uppercase">Loud</span>
                     <span className="font-mono text-[10px] text-white/50">VISUALLY DEAFENING.</span>
                  </div>
                  <div className="flex flex-col gap-2">
                     <Crosshair size={24} className="text-electric" />
                     <span className="font-display font-bold text-xl uppercase">Sharp</span>
                     <span className="font-mono text-[10px] text-white/50">SURGICAL STRATEGY.</span>
                  </div>
               </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;