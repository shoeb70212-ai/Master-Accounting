import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { businessConfig } from '../config/business';

export function WhatsAppWidget() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
      className="hidden md:block fixed bottom-6 right-6 z-[90]"
    >
      <a
        href={`https://wa.me/${businessConfig.whatsapp.replace(/\D/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 relative"
      >
        <MessageCircle className="w-7 h-7" />
        
        {/* Ping Animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />
        
        {/* Hover Tooltip */}
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-white text-brand-900 text-sm font-medium rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-brand-100">
          Chat with us
          {/* Tooltip Arrow */}
          <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white border-r border-t border-brand-100 rotate-45" />
        </div>
      </a>
    </motion.div>
  );
}
