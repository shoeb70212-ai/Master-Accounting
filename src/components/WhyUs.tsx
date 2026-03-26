import { motion } from 'motion/react';
import { Target, ShieldCheck, Zap } from 'lucide-react';
import { Counter } from './ui/Counter';

const reasons = [
  {
    icon: Target,
    title: 'Local Expertise',
    desc: 'Deep understanding of Maharashtra tax laws and Nashik business landscape.',
  },
  {
    icon: ShieldCheck,
    title: 'Personalized Service',
    desc: 'You are not just a number. We provide tailored advice for your unique financial situation.',
  },
  {
    icon: Zap,
    title: 'Transparent Process',
    desc: 'Clear communication, no hidden fees, and proactive updates on your filings.',
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-16 md:py-24 px-4 md:px-12 bg-brand-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent opacity-50" />
      <motion.div 
        animate={{ 
          y: [0, -30, 0],
          x: [0, -15, 0],
        }}
        transition={{ 
          duration: 12, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute -bottom-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-brand-200/40 blur-[120px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16 md:mb-24 pb-12 md:pb-16 border-b border-brand-200/50">
          <div className="flex flex-col items-center text-center">
            <h4 className="text-3xl md:text-5xl font-serif font-medium text-brand-900 mb-1 md:mb-2">
              <Counter to={5000} />+
            </h4>
            <p className="text-brand-600 font-light text-xs md:text-sm uppercase tracking-wider">ITRs Filed</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <h4 className="text-3xl md:text-5xl font-serif font-medium text-brand-900 mb-1 md:mb-2">
              <Counter to={100} />+
            </h4>
            <p className="text-brand-600 font-light text-xs md:text-sm uppercase tracking-wider">Businesses Registered</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <h4 className="text-3xl md:text-5xl font-serif font-medium text-brand-900 mb-1 md:mb-2">
              <Counter to={10} />+
            </h4>
            <p className="text-brand-600 font-light text-xs md:text-sm uppercase tracking-wider">Years Experience</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <h4 className="text-3xl md:text-5xl font-serif font-medium text-brand-900 mb-1 md:mb-2">
              <Counter to={100} />%
            </h4>
            <p className="text-brand-600 font-light text-xs md:text-sm uppercase tracking-wider">Client Satisfaction</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl lg:text-6xl font-serif font-medium leading-tight mb-4 md:mb-6 text-brand-900"
            >
              Why Choose <br />
              <span className="italic text-brand-500">Master Accounting?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base md:text-lg text-brand-600 font-light max-w-md leading-relaxed mb-6 md:mb-8"
            >
              We believe accounting should be a tool for growth, not a source of stress. Our team is dedicated to providing clarity and confidence in your financial decisions.
            </motion.p>
          </div>

          <div className="flex flex-col gap-6 md:gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-4 md:gap-6 group"
              >
                <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 group-hover:bg-brand-900 group-hover:text-white transition-colors duration-300 border border-brand-100 group-hover:border-brand-900">
                  <reason.icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-serif font-medium mb-1 md:mb-2 text-brand-900 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-sm md:text-base text-brand-600 font-light leading-relaxed transition-colors">
                    {reason.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
