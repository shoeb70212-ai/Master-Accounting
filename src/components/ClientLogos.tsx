import React from 'react';
import { motion } from 'motion/react';

interface Logo {
  name: string;
  initials: string;
}

const logos: Logo[] = [
  { name: 'TechFlow Solutions', initials: 'TF' },
  { name: 'Patel Enterprises', initials: 'PE' },
  { name: 'Nexus Industries', initials: 'NI' },
  { name: 'Sharma & Co.', initials: 'SC' },
  { name: 'Global Traders', initials: 'GT' },
  { name: 'Rathi Group', initials: 'RG' },
  { name: 'Apex Manufacturing', initials: 'AM' },
  { name: 'Bright Future Edu', initials: 'BF' },
];

const LogoPill: React.FC<{ name: string; initials: string }> = ({ name, initials }) => {
  return (
    <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full border border-brand-100 shadow-sm hover:shadow-md hover:border-brand-200 transition-all duration-300 cursor-default select-none whitespace-nowrap flex-shrink-0">
      <div className="w-8 h-8 rounded-full bg-brand-900 text-white flex items-center justify-center text-xs font-semibold">
        {initials}
      </div>
      <span className="text-sm font-medium text-brand-700">{name}</span>
    </div>
  );
};

export function ClientLogos() {
  const duplicated = [...logos, ...logos]; // Duplicate for seamless loop
  return (
    <section className="py-8 md:py-10 bg-brand-50 overflow-hidden">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-sm text-brand-500 uppercase tracking-widest font-light mb-6"
      >
        Trusted by businesses across Maharashtra
      </motion.p>
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-brand-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-brand-50 to-transparent z-10 pointer-events-none" />
        
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex gap-4 md:gap-6"
        >
          {duplicated.map((logo, i) => (
            <LogoPill key={`${logo.name}-${i}`} name={logo.name} initials={logo.initials} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
