import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "relative px-8 py-4 font-mono font-bold uppercase tracking-wider transition-colors duration-200 border-2 rounded-full overflow-hidden group";
  
  // Updated Primary: Default Inferno (Aries Red), Hover Acid (Acid Green)
  const variants = {
    primary: "bg-inferno border-inferno text-void",
    secondary: "bg-acid border-acid text-void",
    outline: "bg-transparent border-white/20 text-white hover:border-inferno hover:text-inferno"
  };

  return (
    <motion.button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95, y: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      
      {/* Hover Fill Effect - Primary turns to Acid, Secondary turns to Inferno or White */}
      {(variant === 'primary') && (
        <motion.div 
          className="absolute inset-0 bg-acid"
          initial={{ x: '100%' }}
          whileHover={{ x: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />
      )}

      {(variant === 'secondary') && (
        <motion.div 
          className="absolute inset-0 bg-white"
          initial={{ x: '100%' }}
          whileHover={{ x: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />
      )}
      
      {/* Text Color Swap on Hover */}
      {(variant === 'primary') && (
        <motion.span 
          className="absolute inset-0 z-20 flex items-center justify-center gap-2 text-void"
          initial={{ opacity: 0, x: -20 }}
          whileHover={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          {children}
        </motion.span>
      )}

      {(variant === 'secondary') && (
        <motion.span 
          className="absolute inset-0 z-20 flex items-center justify-center gap-2 text-void"
          initial={{ opacity: 0, x: -20 }}
          whileHover={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, delay: 0.1 }}
        >
          {children}
        </motion.span>
      )}
    </motion.button>
  );
};

export default Button;