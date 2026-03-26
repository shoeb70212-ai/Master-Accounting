import { motion } from 'motion/react';

export function Marquee() {
  const items = [
    "Teachers",
    "Textile Manufacturers",
    "Weavers",
    "Power Loom Industrialists",
    "Sole Proprietors",
    "Pvt Ltd Companies",
    "Salaried Professionals",
    "Startups in Nashik",
  ];

  return (
    <div className="w-full overflow-hidden bg-white border-y border-brand-100 py-8 flex flex-col items-center relative">
      <h3 className="text-sm font-medium text-brand-500 uppercase tracking-widest mb-6">
        Trusted By
      </h3>
      <div className="w-full relative flex items-center">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />
        
        <motion.div
          className="flex whitespace-nowrap items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 200,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {/* Render twice for seamless looping */}
          {[...items, ...items, ...items, ...items].map((item, i) => (
            <div key={i} className="flex items-center">
              <span className="text-sm font-medium text-brand-600 uppercase tracking-widest px-8">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-200" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
