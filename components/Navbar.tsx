import React, { useState, useEffect } from 'react';
import { Menu, X, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section detection
      const sections = ['about', 'arsenal', 'cases', 'war-room'];
      const scrollPosition = window.scrollY + 150; // Offset for header

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
           setActiveSection(section);
           break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if(element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
    setMobileOpen(false);
  };

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'The Arsenal', href: '#arsenal', id: 'arsenal' },
    { label: 'Case Files', href: '#cases', id: 'cases' },
    { label: 'Link Up', href: '#war-room', id: 'war-room' },
  ];

  return (
    <motion.nav 
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'py-4 bg-void/90 backdrop-blur-md border-b border-white/10' : 'py-8'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group relative">
          <motion.div 
            className="w-3 h-3 bg-inferno rounded-full group-hover:bg-acid transition-colors shadow-[0_0_10px_#FF3B00] group-hover:shadow-[0_0_15px_#CCFF00]"
            whileHover={{ scale: 1.5 }}
          />
          <span className="font-display font-black text-2xl tracking-tighter uppercase group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-heatmap transition-all duration-300">
            Ravenur<span className="text-sm align-top">©</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center bg-white/5 rounded-full px-8 py-2 border border-white/10 backdrop-blur-sm shadow-lg shadow-black/50">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`mx-4 font-mono text-sm font-bold uppercase transition-all duration-300 relative group
                ${activeSection === link.id 
                  ? 'text-transparent bg-clip-text bg-heatmap' 
                  : 'text-white/70 hover:text-transparent hover:bg-clip-text hover:bg-heatmap'
                }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-heatmap transition-all duration-300 ${activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <Button variant="secondary" className="!py-2 !px-6 !text-sm hover:shadow-[0_0_20px_rgba(204,255,0,0.4)] transition-shadow" onClick={() => document.getElementById('war-room')?.scrollIntoView({ behavior: 'smooth' })}>
            Hire Me
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          <AnimatePresence mode="wait">
            {mobileOpen ? (
              <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <X />
              </motion.div>
            ) : (
              <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                <Menu />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            className="md:hidden absolute top-full left-0 w-full bg-void border-b border-white/10 p-6 flex flex-col gap-4 overflow-hidden shadow-2xl"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="flex items-center gap-2 font-mono text-xs text-acid mb-4 border-b border-white/10 pb-4">
              <Circle size={8} fill="currentColor" className="animate-pulse" />
              SYSTEM STATUS: ONLINE
            </div>

            {navLinks.map((link, i) => (
              <motion.a 
                key={link.label} 
                href={link.href}
                className={`font-display text-4xl uppercase font-black hover:text-transparent hover:bg-clip-text hover:bg-heatmap transition-all ${activeSection === link.id ? 'text-transparent bg-clip-text bg-heatmap' : 'text-white'}`}
                onClick={(e) => {
                    scrollToSection(e as any, link.href);
                }}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                {link.label}
              </motion.a>
            ))}
             <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
             >
                <Button variant="secondary" className="mt-4 w-full" onClick={() => {
                  setMobileOpen(false);
                  document.getElementById('war-room')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  Hire Me
                </Button>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;