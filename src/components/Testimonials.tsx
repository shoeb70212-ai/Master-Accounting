import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlowCard } from './ui/GlowCard';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    company: 'TechFlow Solutions Pvt Ltd',
    text: 'Master Accounting saved us lakhs in tax planning. Their GST filing is always on time, and the team is incredibly responsive.',
    rating: 5,
  },
  {
    name: 'Priya Deshmukh',
    company: 'Freelance Designer',
    text: 'As a freelancer, I had no idea how to manage my ITR. They made the entire process seamless and stress-free. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Amit Patel',
    company: 'Patel Enterprises',
    text: 'We shifted our entire payroll and bookkeeping to them last year. Best decision we ever made. Total transparency and zero errors.',
    rating: 5,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.9,
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = testimonials.length - 1;
      if (nextIndex >= testimonials.length) nextIndex = 0;
      return nextIndex;
    });
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovered, paginate]);

  return (
    <section className="py-16 md:py-24 px-4 md:px-12 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-medium text-brand-900 mb-4"
          >
            Client Success Stories
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-brand-600 max-w-2xl mx-auto font-light"
          >
            Don't just take our word for it. Here's what our clients have to say about our services.
          </motion.p>
        </div>

        <div 
          className="relative h-[420px] sm:h-[350px] md:h-[300px] w-full flex items-center justify-center"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-live="polite"
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.4 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className="absolute w-full max-w-2xl cursor-grab active:cursor-grabbing px-2 sm:px-0"
            >
              <GlowCard className="p-8 md:p-10 h-full flex flex-col justify-between bg-white shadow-xl border-brand-100">
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-brand-500 text-brand-500" />
                    ))}
                  </div>
                  <p className="text-brand-800 font-serif text-lg md:text-xl italic leading-relaxed mb-8">
                    "{testimonials[currentIndex].text}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-serif font-medium text-xl shrink-0">
                    {testimonials[currentIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-brand-900">{testimonials[currentIndex].name}</h4>
                    <p className="text-sm text-brand-500">{testimonials[currentIndex].company}</p>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-12 z-10 hidden sm:block">
            <button 
              onClick={() => paginate(-1)}
              className="w-10 h-10 rounded-full bg-white shadow-md border border-brand-100 flex items-center justify-center text-brand-600 hover:text-brand-900 hover:bg-brand-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-12 z-10 hidden sm:block">
            <button 
              onClick={() => paginate(1)}
              className="w-10 h-10 rounded-full bg-white shadow-md border border-brand-100 flex items-center justify-center text-brand-600 hover:text-brand-900 hover:bg-brand-50 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-brand-600 w-8' : 'bg-brand-200 hover:bg-brand-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
