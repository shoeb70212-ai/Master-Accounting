import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, MessageCircle, AlertCircle } from 'lucide-react';
import { Magnetic } from './ui/Magnetic';
import emailjs from '@emailjs/browser';
import { businessConfig } from '../config/business';

export function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [messageError, setMessageError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'cooldown'>('idle');
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  useEffect(() => {
    const lastSubmitStr = localStorage.getItem('lastContactSubmit');
    if (lastSubmitStr) {
      const lastSubmit = parseInt(lastSubmitStr, 10);
      const elapsed = (Date.now() - lastSubmit) / 1000;
      if (elapsed < 60) {
        setCooldownRemaining(Math.ceil(60 - elapsed));
      }
    }
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (cooldownRemaining > 0) {
      timer = setInterval(() => {
        setCooldownRemaining(prev => {
          if (prev <= 1) {
            setSubmitStatus('idle');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldownRemaining]);

  const validateName = (value: string) => {
    if (!value.trim()) {
      setNameError('Full name is required.');
      return false;
    }
    setNameError('');
    return true;
  };

  const validatePhone = (value: string) => {
    if (!value) {
      setPhoneError('');
      return true;
    }
    const digitCount = value.replace(/\D/g, '').length;
    const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;
    
    if (!phoneRegex.test(value) || digitCount < 10 || digitCount > 15) {
      setPhoneError('Please enter a valid phone number (10-15 digits).');
      return false;
    }
    setPhoneError('');
    return true;
  };

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError('');
      return true;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      setEmailError('Please enter a valid email address.');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validateMessage = (value: string) => {
    if (!value.trim()) {
      setMessageError('Please enter a message.');
      return false;
    }
    if (value.trim().length < 10) {
      setMessageError('Message must be at least 10 characters long.');
      return false;
    }
    setMessageError('');
    return true;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPhone(val);
    if (phoneError) validatePhone(val);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);
    if (emailError) validateEmail(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isNameValid = validateName(name);
    const isPhoneValid = validatePhone(phone);
    const isEmailValid = validateEmail(email);
    const isMessageValid = validateMessage(message);
    
    if (isNameValid && isPhoneValid && isEmailValid && isMessageValid) {
      if (cooldownRemaining > 0) {
        setSubmitStatus('cooldown');
        return;
      }

      setIsSubmitting(true);
      setSubmitStatus('idle');
      
      try {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID as string,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string,
          { from_name: name, phone, email, service, message },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string
        );
        
        setSubmitStatus('success');
        localStorage.setItem('lastContactSubmit', Date.now().toString());
        setCooldownRemaining(60);
        setName('');
        setPhone('');
        setEmail('');
        setService('');
        setMessage('');
      } catch (error) {
        console.error('Submission error:', error);
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-4 md:px-12 bg-brand-50 relative overflow-hidden section-divider">
      {/* Subtle Dot Matrix Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#A1BCE0_1px,transparent_1px)] [background-size:24px_24px] opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-medium text-brand-900 mb-4"
          >
            Get in Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-brand-600 max-w-2xl mx-auto font-light"
          >
            Ready to streamline your finances? Reach out for a consultation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8 md:gap-10"
          >
            <div className="flex items-start gap-4 md:gap-6 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center text-brand-900 shadow-sm group-hover:bg-brand-900 group-hover:text-white transition-colors duration-300">
                <MapPin className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-serif font-medium text-brand-900 mb-1 md:mb-2">Visit Us</h3>
                <p className="text-sm md:text-base text-brand-600 font-light leading-relaxed">
                  {businessConfig.address.street}<br />
                  {businessConfig.address.city}, {businessConfig.address.state} {businessConfig.address.pincode}<br />
                  {businessConfig.address.country === 'IN' ? 'India' : businessConfig.address.country}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:gap-6 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center text-brand-900 shadow-sm group-hover:bg-brand-900 group-hover:text-white transition-colors duration-300">
                <Phone className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-serif font-medium text-brand-900 mb-1 md:mb-2">Call Us</h3>
                <p className="text-sm md:text-base text-brand-600 font-light leading-relaxed">
                  {businessConfig.phone}<br />
                  Mon-Fri, {businessConfig.hours.weekdays}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:gap-6 group">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center text-brand-900 shadow-sm group-hover:bg-brand-900 group-hover:text-white transition-colors duration-300">
                <Mail className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-serif font-medium text-brand-900 mb-1 md:mb-2">Email Us</h3>
                <p className="text-sm md:text-base text-brand-600 font-light leading-relaxed">
                  {businessConfig.email}<br />
                  <span className="opacity-0 hidden">support email placeholder</span>
                </p>
              </div>
            </div>

            <div className="pt-4 md:pt-6">
              <a
                href={`https://wa.me/${businessConfig.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 rounded-full bg-[#25D366] text-white font-medium hover:bg-[#128C7E] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto text-sm md:text-base"
              >
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 md:p-12 rounded-3xl shadow-sm border border-brand-100"
          >
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-brand-700">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) validateName(e.target.value);
                    }}
                    onBlur={() => validateName(name)}
                    className={`px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-brand-50/50 ${
                      nameError 
                        ? 'border-red-400 focus:ring-red-400' 
                        : 'border-brand-200 focus:ring-brand-500'
                    }`}
                    placeholder="John Doe"
                  />
                  <AnimatePresence>
                    {nameError && (
                      <motion.span 
                        initial={{ opacity: 0, height: 0, y: -5 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -5 }}
                        className="text-xs text-red-500 flex items-center gap-1 mt-1 overflow-hidden"
                      >
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        {nameError}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium text-brand-700">Phone Number <span className="text-brand-400 font-normal">(Optional)</span></label>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={handlePhoneChange}
                    onBlur={() => validatePhone(phone)}
                    className={`px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-brand-50/50 ${
                      phoneError 
                        ? 'border-red-400 focus:ring-red-400' 
                        : 'border-brand-200 focus:ring-brand-500'
                    }`}
                    placeholder="+91 98765 43210"
                  />
                  <AnimatePresence>
                    {phoneError && (
                      <motion.span 
                        initial={{ opacity: 0, height: 0, y: -5 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -5 }}
                        className="text-xs text-red-500 flex items-center gap-1 mt-1 overflow-hidden"
                      >
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        {phoneError}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-brand-700">Email Address <span className="text-brand-400 font-normal">(Optional)</span></label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={handleEmailChange}
                    onBlur={() => validateEmail(email)}
                    className={`px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-brand-50/50 ${
                      emailError 
                        ? 'border-red-400 focus:ring-red-400' 
                        : 'border-brand-200 focus:ring-brand-500'
                    }`}
                    placeholder="john@example.com"
                  />
                  <AnimatePresence>
                    {emailError && (
                      <motion.span 
                        initial={{ opacity: 0, height: 0, y: -5 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -5 }}
                        className="text-xs text-red-500 flex items-center gap-1 mt-1 overflow-hidden"
                      >
                        <AlertCircle className="w-3 h-3 flex-shrink-0" />
                        {emailError}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="text-sm font-medium text-brand-700">Service Required</label>
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="px-4 py-3 rounded-xl border border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all bg-brand-50/50 text-brand-900"
                  >
                    <option value="">Select a service...</option>
                    <option value="gst">GST Filing & Compliance</option>
                    <option value="itr">Income Tax Return (ITR)</option>
                    <option value="bookkeeping">Bookkeeping & Accounting</option>
                    <option value="registration">Business Registration</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-brand-700">Message</label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (messageError) validateMessage(e.target.value);
                  }}
                  onBlur={() => validateMessage(message)}
                  rows={4}
                  className={`px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:border-transparent transition-all bg-brand-50/50 resize-none ${
                    messageError 
                      ? 'border-red-400 focus:ring-red-400' 
                      : 'border-brand-200 focus:ring-brand-500'
                  }`}
                  placeholder="How can we help you?"
                ></textarea>
                <AnimatePresence>
                  {messageError && (
                    <motion.span 
                      initial={{ opacity: 0, height: 0, y: -5 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -5 }}
                      className="text-xs text-red-500 flex items-center gap-1 mt-1 overflow-hidden"
                    >
                      <AlertCircle className="w-3 h-3 flex-shrink-0" />
                      {messageError}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {submitStatus === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-green-50 text-green-800 rounded-xl border border-green-200 text-sm flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2 font-medium text-green-900">
                    <div className="w-5 h-5 rounded-full bg-green-200 flex items-center justify-center">
                      <svg className="w-3 h-3 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    Request Received Successfully!
                  </div>
                  <p className="text-green-700 ml-7">
                    Thank you for reaching out. Our team will review your details and contact you within <strong>24 business hours</strong> to discuss the next steps.
                  </p>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-sm"
                >
                  Oops! Something went wrong. Please try again later.
                </motion.div>
              )}

              {submitStatus === 'cooldown' && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-yellow-50 text-yellow-800 rounded-xl border border-yellow-200 text-sm flex gap-2 items-start"
                >
                  <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0" />
                  <div>
                    <strong className="block mb-1">Please wait before submitting again</strong>
                    You can send another message in <strong>{cooldownRemaining} seconds</strong>.
                  </div>
                </motion.div>
              )}

              <Magnetic>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 px-8 py-4 rounded-xl bg-brand-500 text-white font-medium hover:bg-brand-600 transition-colors shadow-md hover:shadow-lg w-full disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </Magnetic>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
