import React from 'react';
import { Sparkles } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#34452D] text-[#FFFDF7] text-xs md:text-sm py-2 px-4 text-center font-medium tracking-widest flex items-center justify-center gap-2 shadow-inner">
      <Sparkles className="w-3.5 h-3.5 text-[#C5A66A] animate-pulse" />
      <span>FREE SHIPPING ON ORDERS OVER Rs. 5,000 • NATURE MEETS SCIENCE</span>
      <Sparkles className="w-3.5 h-3.5 text-[#C5A66A] animate-pulse hidden sm:inline" />
    </div>
  );
};
