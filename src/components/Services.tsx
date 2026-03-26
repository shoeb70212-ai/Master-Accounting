import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  FileText, 
  Landmark, 
  Calculator, 
  Users, 
  Briefcase, 
  Building2, 
  BarChart3, 
  MapPin,
  TrendingUp,
  ShieldCheck,
  X,
  CheckCircle
} from 'lucide-react';
import { GlowCard } from './ui/GlowCard';
import { scrollToSection } from '../utils/scroll';
import { Service } from '../types';

const services = [
  { 
    icon: BookOpen, 
    title: 'Bookkeeping & Accounting', 
    desc: 'Accurate, up-to-date financial records for your business.', 
    span: 'col-span-1 sm:col-span-2 lg:col-span-2 lg:row-span-2',
    details: 'Maintain pristine financial health with our comprehensive bookkeeping services. We handle everything from daily transaction recording to month-end close, ensuring your books are always tax-ready and compliant with Indian accounting standards.',
    benefits: ['Dedicated professional accountant', 'Monthly financial performance reports', 'Seamless cloud accounting software integration', 'Bank and credit card reconciliation'],
    pricing: 'Custom Quote (Based on requirements)'
  },
  { 
    icon: FileText, 
    title: 'GST Filing & Compliance', 
    desc: 'Timely GSTR-1 & GSTR-3B filings to keep you compliant.', 
    span: 'col-span-1 sm:col-span-2 lg:col-span-2',
    details: 'Navigate the complexities of Goods and Services Tax with ease. Our experts ensure 100% accurate and timely filing of all GST returns, helping you claim maximum Input Tax Credit (ITC) while avoiding penalties.',
    benefits: ['GSTR-1, GSTR-3B & GSTR-9 annual return filing', 'Thorough ITC reconciliation (GSTR-2A/2B)', 'GST registration and modification', 'Assistance with GST notices and assessments'],
    pricing: 'Custom Quote (Based on requirements)'
  },
  { 
    icon: Landmark, 
    title: 'Income Tax Return (ITR)', 
    desc: 'Hassle-free ITR filing for individuals and businesses.', 
    span: 'col-span-1',
    details: 'Maximize your tax refunds and minimize liabilities. We provide expert ITR preparation and filing services tailored for salaried employees, freelancers, professionals, and corporate entities.',
    benefits: ['Optimization of tax deductions under Chapter VI-A', 'Capital gains tax calculation', 'Error-free filing to prevent notices', 'Post-filing support and refund tracking'],
    pricing: 'Starting at ₹2,000/filing'
  },
  { 
    icon: Calculator, 
    title: 'TDS Calculation', 
    desc: 'Precise TDS deduction and quarterly return filings.', 
    span: 'col-span-1',
    details: 'Ensure strict compliance with Tax Deducted at Source regulations. We manage the end-to-end TDS process, from accurate monthly deductions to quarterly return filings and certificate generation.',
    benefits: ['Filing of Form 24Q, 26Q, 27Q & 27EQ', 'Timely generation of Form 16/16A', 'TDS challan payment assistance', 'Correction of previous TDS returns'],
    pricing: 'Custom Quote (Based on requirements)'
  },
  { 
    icon: Users, 
    title: 'Payroll Processing', 
    desc: 'Complete PF & ESI compliance for your workforce.', 
    span: 'col-span-1',
    details: 'Streamline your HR operations with our precise payroll processing. We ensure your employees are paid accurately and on time, while strictly adhering to all statutory labor laws.',
    benefits: ['Automated salary slip generation', 'PF, ESI, and PT calculation & filing', 'Leave and attendance management', 'Full and final settlement processing'],
    pricing: 'Custom Quote (Based on requirements)'
  },
  { 
    icon: Briefcase, 
    title: 'Business Registration', 
    desc: 'Proprietorship, Partnership, Pvt Ltd, and LLP setup.', 
    span: 'col-span-1',
    details: 'Turn your entrepreneurial dream into reality. We guide you through the entire process of incorporating your business, advising on the best entity structure and handling all regulatory paperwork.',
    benefits: ['Company name approval and reservation', 'DSC & DIN generation for directors', 'Drafting of MOA & AOA / Partnership Deed', 'Complimentary PAN & TAN application'],
    pricing: 'Custom Quote (Based on requirements)'
  },
  { 
    icon: Building2, 
    title: 'ROC Filings & MCA', 
    desc: 'Annual compliance and ROC filings for companies.', 
    span: 'col-span-1 sm:col-span-2 lg:col-span-2',
    details: 'Keep your Private Limited Company or LLP in good standing with the Ministry of Corporate Affairs. We handle all mandatory annual compliances and event-based statutory filings.',
    benefits: ['Filing of AOC-4 (Financials) & MGT-7 (Annual Return)', 'Director KYC (DIR-3) compliance', 'Maintenance of statutory registers and minutes', 'Filing for changes in directors or authorized capital'],
    pricing: 'Custom Quote (Based on requirements)'
  },
  { 
    icon: BarChart3, 
    title: 'Financial Statements', 
    desc: 'Preparation of Balance Sheets, P&L, and Cash Flows.', 
    span: 'col-span-1 sm:col-span-2 lg:col-span-2',
    details: 'Gain crystal-clear insights into your business performance. We prepare detailed, compliant financial statements required for bank loans, investor pitches, and management review.',
    benefits: ['Preparation of Balance Sheet and Profit & Loss A/c', 'Detailed Cash Flow and Fund Flow statements', 'Financial projections and CMA data for loans', 'Ratio analysis and performance reporting'],
    pricing: 'Custom Quote (Based on requirements)'
  },
  { 
    icon: TrendingUp, 
    title: 'Tax Planning & Advisory', 
    desc: 'Proactive tax saving strategies, investment planning, and advisory for long-term wealth creation.', 
    span: 'col-span-1 sm:col-span-2 lg:col-span-2',
    details: 'Don\'t just pay taxes—plan them. Our strategic advisory services help high-net-worth individuals and businesses legally minimize tax burdens and structure transactions for optimal wealth creation.',
    benefits: ['Personalized investment advisory (80C, 80D, etc.)', 'Advance tax calculation and payment scheduling', 'Structuring of complex business transactions', 'Succession and estate tax planning'],
    pricing: 'Custom Quote (Based on requirements)'
  },
  { 
    icon: MapPin, 
    title: 'Professional Tax (PT)', 
    desc: 'Maharashtra-specific PT registration and compliance.', 
    span: 'col-span-1 sm:col-span-2 lg:col-span-2',
    details: 'Stay compliant with state-specific labor taxes. We provide end-to-end Professional Tax services specifically tailored for businesses operating within Maharashtra.',
    benefits: ['PTEC (Employer) & PTRC (Employee) registration', 'Timely monthly or annual return filing', 'Payment challan generation', 'Representation during PT assessments'],
    pricing: 'Custom Quote (Based on requirements)'
  },
  { 
    icon: ShieldCheck, 
    title: 'Audit & Assurance Support', 
    desc: 'Comprehensive support for statutory, internal, and tax audits.', 
    span: 'col-span-1 sm:col-span-2 lg:col-span-2',
    details: 'Face your audits with complete confidence. We act as a bridge between your business and the auditors, ensuring all schedules, reconciliations, and documentation are perfectly prepared.',
    benefits: ['Pre-audit readiness assessment and cleanup', 'Liaison with statutory and tax auditors', 'Internal control system review and implementation', 'Resolution of audit queries and observations'],
    pricing: 'Custom Quote (Based on requirements)'
  },
];

export function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedService(null);
      }
    };

    if (selectedService) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedService]);


  return (
    <section id="services" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-12 bg-white relative section-divider">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-brand-900 mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-brand-600 max-w-2xl mx-auto font-light"
          >
            Comprehensive accounting and tax solutions tailored for businesses and individuals in Maharashtra.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 auto-rows-[minmax(160px,auto)] md:auto-rows-[minmax(180px,auto)]">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover="hover"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`${service.span} cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-2xl`}
              onClick={() => setSelectedService(service)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedService(service);
                }
              }}
              aria-label={`View details for ${service.title}`}
            >
              <GlowCard className="h-full p-4 md:p-8 flex flex-col justify-between group">
                <div>
                  <motion.div 
                    variants={{
                      hover: {
                        scale: 1.15,
                        y: -4,
                        rotate: 5,
                        transition: {
                          type: "spring",
                          stiffness: 300,
                          damping: 15
                        }
                      }
                    }}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-brand-50 flex items-center justify-center text-brand-900 mb-4 md:mb-6 shadow-sm border border-brand-100"
                  >
                    <motion.div
                      animate={{ 
                        y: [0, -2, 0],
                      }}
                      transition={{ 
                        duration: 2.5, 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: index * 0.2
                      }}
                    >
                      <service.icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
                    </motion.div>
                  </motion.div>
                  <h3 className="text-base md:text-xl font-serif font-medium text-brand-900 mb-2 md:mb-3 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs md:text-base text-brand-600 font-light leading-relaxed transition-colors">
                    {service.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center text-sm font-medium text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more <span className="ml-1 group-hover:translate-x-1 transition-transform duration-300">→</span>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-brand-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col mx-2 sm:mx-0"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <div className="p-6 md:p-8 border-b border-brand-100 flex items-start justify-between bg-brand-50/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-brand-900 shadow-sm border border-brand-100 shrink-0">
                    <selectedService.icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 id="modal-title" className="text-xl md:text-2xl font-serif font-medium text-brand-900">
                    {selectedService.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-2 rounded-full hover:bg-white text-brand-600 hover:text-brand-900 transition-colors shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto">
                <p className="text-brand-700 leading-relaxed mb-8 text-sm md:text-base">
                  {selectedService.details}
                </p>

                <div className="mb-8">
                  <h4 className="text-lg font-medium text-brand-900 mb-4">Key Benefits & Features</h4>
                  <ul className="space-y-3">
                    {selectedService.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 text-brand-600 text-sm md:text-base">
                        <CheckCircle className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-brand-50 rounded-2xl p-6 border border-brand-100">
                  <h4 className="text-xs font-medium text-brand-900 uppercase tracking-wider mb-2">Pricing</h4>
                  <p className="text-lg md:text-xl font-serif text-brand-700">{selectedService.pricing}</p>
                </div>
              </div>

              <div className="p-6 md:p-8 border-t border-brand-100 bg-gray-50 flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-3 rounded-xl text-brand-600 font-medium hover:bg-brand-100 transition-colors text-center"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={(e) => { scrollToSection(e, '#contact'); setSelectedService(null); }}
                  className="px-6 py-3 rounded-xl bg-brand-900 text-white font-medium hover:bg-brand-800 transition-colors shadow-md hover:shadow-lg text-center"
                >
                  Get Started
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
