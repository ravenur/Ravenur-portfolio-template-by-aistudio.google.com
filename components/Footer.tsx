import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

const Footer: React.FC = () => {
  return (
    <footer className="bg-void pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center text-center mb-24">
           <motion.p 
             className="font-mono text-inferno text-sm mb-4 tracking-[0.3em] uppercase animate-pulse"
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
           >
             ● Live Signal
           </motion.p>
           
           {/* Enhanced Visibility & Hover Effect */}
           <motion.h2 
             className="font-display font-black text-[12vw] leading-none text-white uppercase group cursor-pointer"
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             onClick={() => document.getElementById('war-room')?.scrollIntoView({ behavior: 'smooth' })}
           >
             Ready to <br />
             <motion.span 
               className="block transition-all duration-500 text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 md:text-stroke-white md:text-transparent group-hover:from-inferno group-hover:to-acid group-hover:text-transparent group-hover:bg-clip-text md:group-hover:text-stroke-none group-hover:bg-heatmap animate-gradient bg-300%"
               style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}
               whileHover={{ scale: 1.05 }}
             >
               Burn Bright?
             </motion.span>
           </motion.h2>

           <div className="mt-12 relative group">
             {/* Pulse Effect Background */}
             <div className="absolute inset-0 bg-inferno rounded-full blur-xl opacity-20 group-hover:opacity-60 group-hover:animate-pulse transition-opacity duration-500" />
             
             <Button 
               variant="primary"
               onClick={() => document.getElementById('war-room')?.scrollIntoView({ behavior: 'smooth' })}
               className="!text-xl !px-12 !py-6 relative z-10 shadow-[0_0_20px_rgba(255,59,0,0.3)] hover:shadow-[0_0_40px_rgba(204,255,0,0.6)]"
               whileHover={{ 
                 scale: 1.05, 
                 y: -2,
               }}
               whileTap={{ scale: 0.95 }}
             >
               Book A Call <span className="ml-2">↗</span>
             </Button>
           </div>
        </div>

        <motion.div 
          className="flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-8 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="font-display font-black text-4xl text-white/10 uppercase select-none hover:text-inferno transition-colors duration-500">
            Ravenur
          </div>
          
          <div className="flex gap-8 font-mono text-xs uppercase text-white/50">
            <a href="#" className="hover:text-inferno transition-colors">Instagram</a>
            <a href="#" className="hover:text-inferno transition-colors">TikTok</a>
            <a href="#" className="hover:text-inferno transition-colors">LinkedIn</a>
          </div>

          <div className="font-mono text-xs text-white/30">
            © 2025 NO REPRINTS.
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;