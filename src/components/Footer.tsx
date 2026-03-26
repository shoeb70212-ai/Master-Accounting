import { useState, ReactNode } from 'react';
import { Calculator, Linkedin, Twitter, Facebook, ChevronDown } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';
import { businessConfig } from '../config/business';

function FooterSection({ title, children }: { title: string, children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-brand-100 md:border-none py-4 md:py-0">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex items-center justify-between w-full md:hidden focus:outline-none"
      >
        <h4 className="font-serif font-medium text-brand-900 text-lg">{title}</h4>
        <ChevronDown className={`w-5 h-5 text-brand-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <h4 className="hidden md:block font-serif text-lg font-medium mb-6 text-brand-900">{title}</h4>
      
      <div className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col gap-4 pt-4 md:pt-0`}>
        {children}
      </div>
    </div>
  );
}

export function Footer() {

  return (
    <footer className="bg-white text-brand-900 pt-16 pb-8 md:pt-20 md:pb-10 px-4 md:px-12 border-t border-brand-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-12 mb-12 md:mb-16">
        <div className="flex flex-col gap-6 mb-8 md:mb-0">
          <a href="#" onClick={(e) => scrollToSection(e, '#')} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-brand-900 flex items-center justify-center text-white group-hover:bg-brand-700 transition-colors">
              <Calculator className="w-4 h-4" />
            </div>
            <span className="font-serif text-xl font-medium tracking-wide text-brand-900">
              Master Accounting
            </span>
          </a>
          <p className="text-brand-600 font-light leading-relaxed max-w-xs">
            Your trusted partner for comprehensive accounting, tax, and compliance services in {businessConfig.address.city}, {businessConfig.address.state}.
          </p>
          <div className="flex gap-4">
            <a href={businessConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 hover:bg-brand-900 hover:text-white hover:-translate-y-1 transition-all duration-300 border border-brand-100" aria-label="LinkedIn Profile">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={businessConfig.social.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 hover:bg-brand-900 hover:text-white hover:-translate-y-1 transition-all duration-300 border border-brand-100" aria-label="Twitter Profile">
              <Twitter className="w-4 h-4" />
            </a>
            <a href={businessConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 hover:bg-brand-900 hover:text-white hover:-translate-y-1 transition-all duration-300 border border-brand-100" aria-label="Facebook Page">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        <FooterSection title="Quick Links">
          <ul className="flex flex-col gap-4">
            <li><a href="#services" onClick={(e) => scrollToSection(e, '#services')} className="text-brand-600 hover:text-brand-900 transition-colors font-light inline-block link-underline">Services</a></li>
            <li><a href="#why-us" onClick={(e) => scrollToSection(e, '#why-us')} className="text-brand-600 hover:text-brand-900 transition-colors font-light inline-block link-underline">Why Us</a></li>
            <li><a href="#team" onClick={(e) => scrollToSection(e, '#team')} className="text-brand-600 hover:text-brand-900 transition-colors font-light inline-block link-underline">Our Team</a></li>
            <li><a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="text-brand-600 hover:text-brand-900 transition-colors font-light inline-block link-underline">Contact Us</a></li>
          </ul>
        </FooterSection>

        <FooterSection title="Services">
          <ul className="flex flex-col gap-4">
            <li><a href="#services" onClick={(e) => scrollToSection(e, '#services')} className="text-brand-600 hover:text-brand-900 transition-colors font-light inline-block link-underline">GST Filing</a></li>
            <li><a href="#services" onClick={(e) => scrollToSection(e, '#services')} className="text-brand-600 hover:text-brand-900 transition-colors font-light inline-block link-underline">Income Tax Return</a></li>
            <li><a href="#services" onClick={(e) => scrollToSection(e, '#services')} className="text-brand-600 hover:text-brand-900 transition-colors font-light inline-block link-underline">Bookkeeping</a></li>
            <li><a href="#services" onClick={(e) => scrollToSection(e, '#services')} className="text-brand-600 hover:text-brand-900 transition-colors font-light inline-block link-underline">Business Registration</a></li>
          </ul>
        </FooterSection>

        <FooterSection title="Contact">
          <ul className="flex flex-col gap-4 text-brand-600 font-light">
            <li>{businessConfig.address.street}</li>
            <li>{businessConfig.address.city}, {businessConfig.address.state} {businessConfig.address.pincode}</li>
            <li>{businessConfig.phone}</li>
            <li>{businessConfig.email}</li>
          </ul>
        </FooterSection>
      </div>

      <div className="max-w-7xl mx-auto pt-6 md:pt-8 border-t border-brand-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-sm text-brand-500 font-light text-center md:text-left">
        <p>&copy; {new Date().getFullYear()} {businessConfig.name}. All rights reserved.</p>
        <div className="flex gap-4 md:gap-6">
          <a href="#" onClick={(e) => scrollToSection(e, '#')} className="hover:text-brand-900 transition-colors">Privacy Policy</a>
          <a href="#" onClick={(e) => scrollToSection(e, '#')} className="hover:text-brand-900 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
