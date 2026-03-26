import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Mail, ChevronDown } from 'lucide-react';
import { GlowCard } from './ui/GlowCard';
import { businessConfig } from '../config/business';

const team = [
  {
    name: 'Saqib',
    role: 'Senior Partner',
    bio: 'With over 15 years of experience in tax planning and corporate compliance, Saqib leads the firm with a focus on strategic financial growth. His expertise spans across international taxation, mergers and acquisitions, and complex regulatory frameworks, ensuring clients receive top-tier advisory services.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800&h=800',
  },
  {
    name: 'Tanveer',
    role: 'Tax & Audit Specialist',
    bio: 'Tanveer specializes in GST compliance and complex ITR filings, ensuring our clients remain fully compliant and optimized. He has a proven track record of successfully representing clients before tax authorities and resolving intricate tax disputes with precision and efficiency.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800&h=800',
  },
  {
    name: 'Mothashim',
    role: 'Accounting Consultant',
    bio: 'Mothashim handles day-to-day bookkeeping, payroll processing, and financial statement preparation with meticulous attention to detail. He is passionate about leveraging modern cloud accounting software to streamline financial operations and provide real-time insights to business owners.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800&h=800',
  },
];

const TeamMemberCard: React.FC<{ member: typeof team[0], index: number }> = ({ member, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="min-w-[85vw] sm:min-w-[45vw] md:min-w-0 snap-center h-full cursor-pointer"
    >
      <GlowCard className="p-6 md:p-8 h-full flex flex-col items-center text-center group">
        <div className="relative w-24 h-24 md:w-40 md:h-40 mb-4 md:mb-6 overflow-hidden rounded-full border-4 border-brand-50 shadow-md group-hover:border-brand-200 transition-colors duration-300 flex-shrink-0">
          <img
            src={member.image}
            alt={member.name}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-brand-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <h3 className="text-xl md:text-2xl font-serif font-medium text-brand-900 mb-1">
          {member.name}
        </h3>
        <p className="text-xs md:text-sm font-medium text-brand-500 uppercase tracking-wider mb-3 md:mb-4">
          {member.role}
        </p>
        
        <div className="flex-grow flex flex-col items-center w-full">
          <motion.div 
            initial={false}
            animate={{ height: isExpanded ? "auto" : "4.5rem" }}
            className="overflow-hidden relative w-full"
          >
            <p className="text-sm md:text-base text-brand-600 font-light leading-relaxed mb-4 md:mb-6">
              {member.bio}
            </p>
            {!isExpanded && (
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent pointer-events-none" />
            )}
          </motion.div>
          
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-brand-500 hover:text-brand-900 text-sm font-medium flex items-center gap-1 mt-2 mb-6 transition-colors"
          >
            {isExpanded ? 'Read Less' : 'Read More'}
            <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>
        </div>

        <div className="flex gap-4 mt-auto">
          <a href={businessConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 hover:bg-brand-900 hover:text-white transition-colors duration-300 border border-brand-100" aria-label={`LinkedIn for ${member.name}`}>
            <Linkedin className="w-4 h-4" />
          </a>
          <a href={`mailto:${businessConfig.email}`} className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 hover:bg-brand-900 hover:text-white transition-colors duration-300 border border-brand-100" aria-label={`Email ${member.name}`}>
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </GlowCard>
    </motion.div>
  );
}

export function Team() {
  return (
    <section id="team" className="py-16 md:py-24 px-4 md:px-12 bg-white relative section-divider">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-medium text-brand-900 mb-4"
          >
            Meet the Team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-brand-600 max-w-2xl mx-auto font-light"
          >
            A dedicated group of professionals committed to your financial success.
          </motion.p>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-8 pb-8 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 hide-scrollbar">
          {team.map((member, index) => (
            <TeamMemberCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
