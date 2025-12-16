import React, { useState } from 'react';
import Button from './Button';
import { Lock, Zap, Send, CheckCircle, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WarRoom: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');
    // Simulate API call / Email sending
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="war-room" className="py-24 bg-[#080808] border-t border-white/10 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Left Column: Pitch & Context */}
          <motion.div 
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-acid font-mono mb-4 block animate-pulse">● SECURED CONNECTION</span>
            <h2 className="font-display font-black text-6xl md:text-8xl uppercase leading-none mb-6">
              Enter The <br/>
              <span className="text-outline-white hover:text-white transition-colors duration-500">War Room</span>
            </h2>
            <p className="font-mono text-white/70 text-lg mb-8 max-w-md">
              Skip the small talk. Book a strategy tear-down. We don't whisper. We build brands that scream your truth.
            </p>
            
            <div className="flex flex-col gap-4 mb-8">
              <motion.div 
                className="flex items-center gap-3 text-sm font-mono text-inferno"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Lock size={16} />
                <span>NDA Included automatically</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3 text-sm font-mono text-inferno"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Zap size={16} />
                <span>Direct Strategy. No Account Managers.</span>
              </motion.div>
            </div>

            <motion.div 
              className="p-6 border border-white/10 bg-white/5 backdrop-blur rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
               <h4 className="font-display font-bold text-xl uppercase mb-2">Send Intel</h4>
               <p className="text-sm font-mono text-white/60 mb-4">Have a project? Don't be shy. We reply faster than your ex.</p>
               
               <div className="flex flex-col gap-3">
                 <div className="flex items-center gap-2 text-white font-mono border-b border-white/20 pb-2">
                   <span className="text-acid">Email:</span> 
                   <a href="mailto:hello@ravenur.design" className="hover:text-inferno transition-colors">hello@ravenur.design</a>
                 </div>
                 
                 <a 
                   href="https://wa.me/15550000000" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="flex items-center gap-2 text-white font-mono hover:text-acid transition-colors w-fit group"
                 >
                   <MessageCircle size={18} className="text-acid group-hover:text-white transition-colors" />
                   <span>Chat on WhatsApp</span>
                   <span className="opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 duration-300">→</span>
                 </a>
               </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Intake Form */}
          <motion.div 
            className="bg-concrete border border-white/10 p-1 rounded-2xl shadow-2xl shadow-inferno/5"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-void h-full rounded-xl p-6 md:p-8 flex flex-col relative overflow-hidden">
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex-grow flex flex-col items-center justify-center text-center py-20"
                  >
                    <div className="w-20 h-20 bg-acid rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_#CCFF00]">
                      <CheckCircle size={40} className="text-void" />
                    </div>
                    <h3 className="font-display font-black text-3xl uppercase mb-2 text-white">Intel Secured</h3>
                    <p className="font-mono text-white/60 max-w-xs">
                      Deployment orders have been sent to your inbox. Stand by for contact.
                    </p>
                    <Button variant="outline" className="mt-8" onClick={() => setFormState('idle')}>
                      Send Another Signal
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col h-full"
                  >
                    <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                      <h3 className="font-mono font-bold text-white uppercase tracking-widest">Identify Yourself</h3>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-inferno animate-pulse" />
                        <div className="w-2 h-2 rounded-full bg-white/20" />
                        <div className="w-2 h-2 rounded-full bg-white/20" />
                      </div>
                    </div>

                    <div className="space-y-6 flex-grow">
                      {/* Name */}
                      <div className="group">
                        <label className="block text-xs font-mono text-acid mb-2 uppercase">Full Name</label>
                        <input 
                          type="text" 
                          required
                          className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-acid focus:outline-none focus:bg-white/10 transition-all rounded-sm placeholder:text-white/20"
                          placeholder="AGENT NAME"
                        />
                      </div>

                      {/* Email */}
                      <div className="group">
                        <label className="block text-xs font-mono text-acid mb-2 uppercase">Email Frequency</label>
                        <input 
                          type="email" 
                          required
                          className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-acid focus:outline-none focus:bg-white/10 transition-all rounded-sm placeholder:text-white/20"
                          placeholder="CONTACT@DOMAIN.COM"
                        />
                      </div>

                      {/* WhatsApp */}
                      <div className="group">
                        <label className="block text-xs font-mono text-acid mb-2 uppercase">WhatsApp / Signal</label>
                        <input 
                          type="tel" 
                          className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-acid focus:outline-none focus:bg-white/10 transition-all rounded-sm placeholder:text-white/20"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>

                      {/* Calendaring Option */}
                      <div className="group">
                        <label className="block text-xs font-mono text-acid mb-2 uppercase">Preferred Deployment</label>
                        <select className="w-full bg-white/5 border border-white/10 p-4 text-white font-mono focus:border-acid focus:outline-none focus:bg-white/10 transition-all rounded-sm appearance-none cursor-pointer">
                          <option className="bg-void">Urgent (This Week)</option>
                          <option className="bg-void">Standard (Next 2 Weeks)</option>
                          <option className="bg-void">Future Ops (Next Month)</option>
                          <option className="bg-void">Just Browsing</option>
                        </select>
                      </div>
                    </div>

                    <div className="mt-8">
                       <Button 
                         variant="primary" 
                         fullWidth 
                         type="submit" 
                         disabled={formState === 'loading'}
                         className="flex items-center justify-center gap-2 group/btn"
                       >
                         {formState === 'loading' ? 'Transmitting...' : (
                           <>
                             Initiate Sequence <Send size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                           </>
                         )}
                       </Button>
                       <p className="text-[10px] text-white/30 text-center mt-4 font-mono">
                         BY SUBMITTING, YOU AGREE TO OUR BATTLE TERMS & CONDITIONS.
                       </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WarRoom;