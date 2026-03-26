import { Phone, MessageCircle } from 'lucide-react';
import { businessConfig } from '../config/business';

export function MobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-brand-100 p-3 flex gap-3 z-[100] shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <a 
        href={`tel:${businessConfig.phone.replace(/[^0-9+]/g, '')}`} 
        className="flex-1 flex items-center justify-center gap-2 bg-brand-50 text-brand-900 py-3 rounded-xl font-medium text-sm border border-brand-200 active:bg-brand-100 transition-colors"
      >
        <Phone className="w-4 h-4" />
        Call Now
      </a>
      <a 
        href={`https://wa.me/${businessConfig.whatsapp.replace(/\D/g, '')}`} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-medium text-sm shadow-sm active:bg-[#128C7E] transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        WhatsApp
      </a>
    </div>
  );
}
