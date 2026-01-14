
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAVIGATION_LINKS, getWhatsAppLink } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const onlineCitasLink = getWhatsAppLink("Hola Odóntika, me gustaría agendar una cita online.");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'glass-header shadow-lg py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-12 flex items-center justify-between">
        {/* Logo Section */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="w-12 h-12 bg-white flex items-center justify-center border-2 border-primary rounded-2xl overflow-hidden shadow-lg group-hover:rotate-12 transition-transform duration-300">
             <svg viewBox="0 0 24 24" className="w-8 h-8 text-primary" fill="currentColor">
                <path d="M12,2C10.34,2,9,3.34,9,5c0,1.4,0.96,2.57,2.25,2.91C11.16,9.14,10,10,8.5,10c-1.93,0-3.5-1.57-3.5-3.5S6.57,3,8.5,3 C9.33,3,10,2.33,10,1.5S9.33,0,8.5,0C5.46,0,3,2.46,3,5.5S5.46,11,8.5,11c1.23,0,2.36-0.41,3.25-1.1c0.16,2.25,1.75,4.1,4.25,4.1 c0.55,0,1,0.45,1,1s-0.45,1-1,1c-3.31,0-6-2.69-6-6c0-0.55-0.45-1-1-1s-1,0.45-1,1c0,4.42,3.58,8,8,8s8-3.58,8-8 C21,8.19,17.41,4.6,12,2z" />
             </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold text-[#1a2d5e] leading-none tracking-tighter">ODÓNTIKA</span>
            <span className="text-[10px] uppercase font-bold text-primary tracking-[0.3em] leading-tight">Elite Dental</span>
          </div>
        </a>

        {/* Navigation Menu */}
        <nav className="hidden lg:flex items-center space-x-10">
          {NAVIGATION_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-sm font-bold text-[#1a2d5e] transition-colors hover:text-primary group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Call to Action */}
        <div className="flex items-center space-x-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={onlineCitasLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block bg-primary text-white px-8 py-3 rounded-xl font-bold text-xs tracking-widest shadow-xl shadow-primary/30 hover:bg-primary-dark transition-all"
          >
            AGENDAR CITA
          </motion.a>
          
          {/* Mobile Menu Icon Mockup */}
          <button className="lg:hidden w-10 h-10 flex flex-col items-center justify-center space-y-1.5 bg-slate-100 rounded-lg">
            <div className="w-6 h-0.5 bg-[#1a2d5e]"></div>
            <div className="w-4 h-0.5 bg-primary self-start ml-2"></div>
            <div className="w-6 h-0.5 bg-[#1a2d5e]"></div>
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
