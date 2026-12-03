import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const handleWhatsAppChat = () => {
    const message = encodeURIComponent("Hello VERDÉLLE Concierge, I would like expert skincare advice and product recommendations.");
    window.open(`https://wa.me/923001234567?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppChat}
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#20ba5a] hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      aria-label="WhatsApp Chat"
    >
      <MessageCircle className="w-7 h-7 fill-current" />
      <span className="absolute right-full mr-3 bg-[#FFFDF7] text-[#34452D] text-xs font-serif font-bold px-3 py-1.5 rounded-xl shadow-lg border border-[#E9E1D1] opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap">
        Chat with Skincare Expert 🌿
      </span>
    </button>
  );
};
