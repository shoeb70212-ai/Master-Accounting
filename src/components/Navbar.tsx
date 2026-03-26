import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, Menu, X } from 'lucide-react';
import { TaxTicker } from './TaxTicker';
import { scrollToSection } from '../utils/scroll';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex flex-col ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <TaxTicker />
      <div className={`w-full transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#" onClick={(e) => { scrollToSection(e, '#'); setIsMobileMenuOpen(false); }} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-brand-900 flex items-center justify-center text-white group-hover:bg-brand-700 transition-colors">
              <Calculator className="w-4 h-4" />
            </div>
            <span className="font-serif text-xl font-medium tracking-wide text-brand-900">
              Master Accounting
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => { scrollToSection(e, link.href); setIsMobileMenuOpen(false); }}
                className="relative px-4 py-2 text-sm font-medium text-brand-600 hover:text-brand-900 transition-colors group rounded-full"
              >
                <span className="relative z-10">{link.name}</span>
                
                {/* Shimmering border container */}
                <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden">
                  <span className="absolute inset-[-100%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#D4AF37_50%,transparent_100%)]" />
                </span>
                {/* Inner background mask */}
                <span className="absolute inset-[1px] rounded-full bg-white/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => { scrollToSection(e, '#contact'); setIsMobileMenuOpen(false); }}
              className="px-5 py-2.5 rounded-full bg-brand-900 text-white text-sm font-medium hover:bg-brand-800 transition-colors shadow-sm"
            >
              Book a Consultation
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-brand-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
      {isMobileMenuOpen && (
        <>
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           onClick={() => setIsMobileMenuOpen(false)}
           className="fixed inset-0 bg-brand-900/60 backdrop-blur-sm z-40 md:hidden"
        />
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-brand-100 py-4 px-6 flex flex-col gap-4 z-50"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => { scrollToSection(e, link.href); setIsMobileMenuOpen(false); }}
              className="relative px-4 py-3 text-base font-medium text-brand-700 hover:text-brand-900 transition-colors group rounded-xl"
            >
              <span className="relative z-10">{link.name}</span>
              
              {/* Shimmering border container */}
              <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden">
                <span className="absolute inset-[-100%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#D4AF37_50%,transparent_100%)]" />
              </span>
              {/* Inner background mask */}
              <span className="absolute inset-[1px] rounded-xl bg-white/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { scrollToSection(e, '#contact'); setIsMobileMenuOpen(false); }}
            className="mt-2 px-5 py-3 rounded-lg bg-brand-900 text-white text-center text-sm font-medium hover:bg-brand-800 transition-colors"
          >
            Book a Consultation
          </a>
        </motion.div>
        </>
      )}
      </AnimatePresence>
    </motion.header>
  );
}
