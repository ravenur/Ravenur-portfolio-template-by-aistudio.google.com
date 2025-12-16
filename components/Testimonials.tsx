import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Ravenur didn't just design a logo. They threw a molotov cocktail at our old brand and built a fortress on the ashes.",
    author: "Alex V.",
    role: "CEO, Hyperdrive Systems",
    borderColor: "border-inferno"
  },
  {
    id: 2,
    quote: "We were drowning in beige. Ravenur pulled us out, slapped us awake, and gave us a visual identity that actually converts.",
    author: "Sarah J.",
    role: "Founder, Neon Roots",
    borderColor: "border-acid"
  },
  {
    id: 3,
    quote: "Pure chaos energy channeled into strategic precision. The ROI on this rebrand was visible within 48 hours of launch.",
    author: "Marcus T.",
    role: "Director, Void Walker",
    borderColor: "border-electric"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-void relative overflow-hidden">
      {/* Background Noise/Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 border-l-4 border-inferno pl-6"
        >
          <h2 className="font-display font-black text-4xl md:text-6xl uppercase text-white">
            Battle Reports
          </h2>
          <p className="font-mono text-white/50 mt-2">// DECLASSIFIED FEEDBACK</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className={`bg-white/5 backdrop-blur-sm border-t-2 ${t.borderColor} p-8 relative group hover:bg-white/10 transition-colors duration-500`}
            >
              <Quote size={40} className="text-white/10 absolute top-4 right-4 group-hover:text-white/20 transition-colors" />
              
              <p className="font-display font-bold text-lg md:text-xl uppercase leading-relaxed mb-8 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all">
                "{t.quote}"
              </p>
              
              <div className="flex flex-col">
                <span className="font-mono font-bold text-inferno uppercase tracking-widest text-sm">{t.author}</span>
                <span className="font-mono text-xs text-white/40">{t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;