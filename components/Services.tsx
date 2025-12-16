import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ServiceTier } from '../types';
import { Check, Flame, Zap, Star } from 'lucide-react';

const tiers: ServiceTier[] = [
  {
    id: 'spark',
    title: 'THE SPARK',
    subtitle: 'Brand Audit & Strategy',
    features: ['Vibe Check & Audit', 'Competitor Takedown', 'Visual Roadmap', 'Strategy Deck'],
    tag: 'STARTING AT $2K',
    tagColor: 'acid',
    price: '$2,000'
  },
  {
    id: 'blaze',
    title: 'THE BLAZE',
    subtitle: 'Visual Identity System',
    features: ['Dynamic Logo Suite', 'Type & Color Theory', 'Social Assets (5x)', 'Brand Guidelines'],
    tag: 'MOST POPULAR',
    tagColor: 'inferno',
    price: '$5,500'
  },
  {
    id: 'inferno',
    title: 'THE INFERNO',
    subtitle: 'Full Brand Takeover',
    features: ['Everything in Blaze +', 'Webflow Development', 'Launch Campaign', '30 Days Support'],
    tag: 'LIMITED SPOTS',
    tagColor: 'electric',
    price: '$12,000+'
  }
];

const Services: React.FC = () => {
  return (
    <section id="arsenal" className="py-24 bg-void relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 border-b border-white/20 pb-8 flex flex-col md:flex-row justify-between items-end gap-4">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="font-display font-black text-5xl md:text-7xl uppercase text-white cursor-default"
              whileHover="hover"
            >
              <motion.span 
                className="inline-block"
                style={{ WebkitBackgroundClip: 'text', backgroundClip: 'text' }}
                variants={{
                  hover: { 
                    color: 'transparent', 
                    backgroundImage: 'linear-gradient(to right, #FF3B00, #FF0099, #FF3B00)',
                    scale: 1.02,
                    transition: { duration: 0.3 } 
                  }
                }}
              >
                The Arsenal
              </motion.span>
            </motion.h2>
            <span className="text-inferno font-mono mt-2 block tracking-widest">// CHOOSE YOUR WEAPON</span>
          </motion.div>
          <motion.div 
            className="font-mono text-white/50 text-right max-w-sm"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Scalable solutions for businesses ready to dominate their sector.
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="group relative bg-concrete border border-white/10 hover:border-inferno hover:bg-inferno transition-all duration-300 flex flex-col overflow-hidden cursor-hover"
            >
              <div className="p-8 flex flex-col h-full relative z-10">
                {/* Badge */}
                <div className={`self-end font-mono text-xs font-bold px-2 py-1 mb-12 uppercase transition-colors duration-300 ${
                   tier.tagColor === 'acid' ? 'bg-acid text-void' : tier.tagColor === 'inferno' ? 'bg-inferno text-void' : 'bg-electric text-white'
                } group-hover:bg-void group-hover:text-inferno`}>
                  {tier.tag}
                </div>

                {/* Content */}
                <h3 className="font-display font-black text-3xl uppercase mb-2 group-hover:text-void transition-colors duration-300">{tier.title}</h3>
                <p className="font-mono text-white/60 text-sm mb-8 border-b border-white/10 pb-4 group-hover:text-void/70 group-hover:border-void/20 transition-colors duration-300">
                  // {tier.subtitle}
                </p>

                <ul className="space-y-4 mb-12 flex-grow">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-mono group-hover:text-void transition-colors duration-300">
                      <span className="group-hover:hidden">
                        {tier.id === 'spark' && <Zap size={16} className="text-acid mt-0.5" />}
                        {tier.id === 'blaze' && <Flame size={16} className="text-inferno mt-0.5" />}
                        {tier.id === 'inferno' && <Star size={16} className="text-electric mt-0.5" />}
                      </span>
                      <span className="hidden group-hover:block">
                        <Check size={16} className="text-void mt-0.5" />
                      </span>
                      <span className="text-white/90 group-hover:text-void transition-colors duration-300">{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-void group-hover:text-inferno group-hover:border-void transition-all"
                  onClick={() => document.getElementById('war-room')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Select Loadout
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;