import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { Magnetic } from './ui/Magnetic';
import { Marquee } from './Marquee';
import { useRef } from 'react';
import { scrollToSection } from '../utils/scroll';
export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const headline = "Data sent, consider it done";
  const words = headline.split(" ");


  return (
    <>
      <section 
        ref={containerRef}
        className="relative min-h-[80vh] md:min-h-[100vh] flex items-center justify-center pt-32 pb-16 md:pt-40 md:pb-24 px-4 md:px-12 overflow-hidden bg-brand-50"
      >
        {/* Animated Gradient Mesh Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full bg-gradient-to-br from-brand-200/40 to-brand-400/20 blur-[100px] md:blur-[140px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.4, 0.2],
              x: [0, 100, 0],
              y: [0, -50, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute -bottom-[20%] -left-[10%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full bg-gradient-to-tr from-brand-500/10 to-emerald-400/10 blur-[100px] md:blur-[120px]" 
          />
        </div>

        {/* Subtle Dot Matrix Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#A1BCE0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
        
        {/* Floating Abstract Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -40, 0], rotate: [0, 45, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[15%] w-16 h-16 md:w-24 md:h-24 rounded-3xl border border-brand-200/50 bg-white/20 backdrop-blur-md hidden md:block"
          />
          <motion.div
            animate={{ y: [0, 50, 0], rotate: [0, -30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[25%] right-[15%] w-20 h-20 md:w-32 md:h-32 rounded-full border border-brand-300/30 bg-gradient-to-br from-white/40 to-transparent backdrop-blur-md hidden md:block"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-[30%] right-[25%] w-4 h-4 rounded-full bg-brand-400/40 blur-[2px]"
          />
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
            className="absolute bottom-[40%] left-[20%] w-6 h-6 rounded-full bg-emerald-400/30 blur-[2px]"
          />
        </div>

        <motion.div 
          style={{ y, opacity }}
          className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center"
        >
          {/* Live Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-brand-200/50 shadow-sm mb-8 md:mb-12"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs md:text-sm font-medium text-brand-800">Accepting new clients for FY 26-27</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-brand-900 leading-[1.1] tracking-tight mb-6 md:mb-8 flex flex-wrap justify-center gap-x-3 md:gap-x-5 gap-y-2 md:gap-y-4">
            {words.map((word, index) => (
              <span key={index} className="overflow-hidden inline-block py-2">
                <motion.span
                  className={`inline-block ${word === 'done' ? 'text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-700 italic pr-2' : ''}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 1.5,
                    ease: "easeOut",
                    delay: 0.1 + index * 0.15,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
            className="text-lg md:text-2xl text-brand-600 max-w-3xl mx-auto leading-relaxed mb-10 md:mb-12 font-light px-4"
          >
            We provide modern, transparent, and precise accounting services for small businesses, freelancers, and individuals. You focus on growth; <span className="font-medium text-brand-800">we'll own the numbers.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-4"
          >
            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="w-full sm:w-auto px-8 py-4 md:px-10 md:py-5 rounded-full bg-brand-900 text-white font-medium hover:bg-brand-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-3 group text-base md:text-lg relative overflow-hidden"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-brand-500/0 via-white/20 to-brand-500/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                <Sparkles className="w-5 h-5 text-brand-300" />
                <span>Book a Consultation</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#services"
                onClick={(e) => scrollToSection(e, '#services')}
                className="w-full sm:w-auto px-8 py-4 md:px-10 md:py-5 rounded-full bg-white/80 backdrop-blur-md text-brand-900 font-medium border border-brand-200 hover:border-brand-400 hover:bg-white transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 group text-base md:text-lg"
              >
                Explore Services
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </section>
      <Marquee />
    </>
  );
}
