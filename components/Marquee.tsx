import React from 'react';
import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
  className?: string;
  speed?: number;
}

const Marquee: React.FC<MarqueeProps> = ({ text, direction = 'left', className = '', speed = 20 }) => {
  return (
    <div className={`flex overflow-hidden whitespace-nowrap border-y border-inferno/30 bg-inferno/5 py-3 ${className}`}>
      <motion.div
        className="flex"
        animate={{
          x: direction === 'left' ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="mx-4 font-display font-black text-2xl uppercase tracking-widest text-inferno">
            {text} <span className="text-white mx-4">///</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;