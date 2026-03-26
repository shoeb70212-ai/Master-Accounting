import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What documents do I need for ITR filing?",
    answer: "For salaried individuals, Form 16, PAN, Aadhaar, and bank statements are required. For businesses, we'll need your P&L statement, balance sheet, GST returns, and bank statements."
  },
  {
    question: "Do I need to register for GST?",
    answer: "If your business turnover exceeds ₹40 Lakhs (₹20 Lakhs for services) in a financial year, GST registration is mandatory. However, voluntary registration can be beneficial for claiming input tax credit."
  },
  {
    question: "How long does it take to register a Pvt Ltd Company?",
    answer: "Typically, it takes 10-15 working days to register a Private Limited Company, subject to document availability and ROC processing times."
  },
  {
    question: "Can you handle accounting for remote/freelance workers?",
    answer: "Absolutely! We specialize in managing finances, tax planning, and compliance for freelancers and remote workers across India."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 px-4 md:px-12 bg-brand-50 relative section-divider">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-medium text-brand-900 mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border border-brand-200 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
                className="w-full flex items-center justify-between p-4 md:p-6 text-left focus:outline-none cursor-pointer"
              >
                <span className="font-medium text-brand-900 text-base md:text-lg">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="flex-shrink-0 ml-4 text-brand-500"
                >
                  <ChevronDown className="w-4 h-4 md:w-5 md:h-5" />
                </motion.div>
              </button>
              
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-4 md:px-6 pb-4 md:pb-6 text-sm md:text-base text-brand-600 font-light leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
