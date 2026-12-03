import React from 'react';
import { Leaf, Sparkles, Mail, Phone, MapPin, Instagram, Facebook, Send } from 'lucide-react';
import { ActivePage } from '../types';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage }) => {
  return (
    <footer className="bg-[#34452D] text-[#FFFDF7] pt-16 pb-12 border-t border-[#66764D]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#66764D]">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#FFFDF7] flex items-center justify-center text-[#34452D]">
                <Leaf className="w-5 h-5 text-[#66764D]" />
              </div>
              <div>
                <span className="font-serif text-2xl tracking-wider font-bold text-[#FFFDF7]">VERDÉLLE</span>
                <span className="block text-[9px] tracking-[0.25em] text-[#A7B49A] uppercase font-medium">Nature Meets Science</span>
              </div>
            </div>
            
            <p className="text-[#FFFDF7]/80 text-sm max-w-sm font-sans leading-relaxed">
              International luxury botanical skincare formulating pristine ingredients for healthy, luminous skin and barrier repair.
            </p>

            <div className="flex gap-3 pt-2">
              <a href="#instagram" onClick={(e) => { e.preventDefault(); alert('Instagram: @verdelle.skin'); }} className="w-9 h-9 rounded-full bg-[#66764D]/50 hover:bg-[#C5A66A] hover:text-[#34452D] flex items-center justify-center transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" onClick={(e) => { e.preventDefault(); alert('Facebook: Verdelle Skincare'); }} className="w-9 h-9 rounded-full bg-[#66764D]/50 hover:bg-[#C5A66A] hover:text-[#34452D] flex items-center justify-center transition">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#C5A66A]">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#FFFDF7]/80 font-sans">
              <li><button onClick={() => setActivePage('shop')} className="hover:text-[#C5A66A] transition">Shop All</button></li>
              <li><button onClick={() => setActivePage('bestsellers')} className="hover:text-[#C5A66A] transition">Best Sellers</button></li>
              <li><button onClick={() => setActivePage('new-arrivals')} className="hover:text-[#C5A66A] transition">New Arrivals</button></li>
              <li><button onClick={() => setActivePage('collections')} className="hover:text-[#C5A66A] transition">Collections</button></li>
              <li><button onClick={() => setActivePage('about')} className="hover:text-[#C5A66A] transition">About Us</button></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#C5A66A]">Customer Care</h4>
            <ul className="space-y-2 text-sm text-[#FFFDF7]/80 font-sans">
              <li><button onClick={() => setActivePage('contact')} className="hover:text-[#C5A66A] transition">Contact Us</button></li>
              <li><button onClick={() => setActivePage('faqs')} className="hover:text-[#C5A66A] transition">FAQs</button></li>
              <li><button onClick={() => setActivePage('shipping')} className="hover:text-[#C5A66A] transition">Shipping Policy</button></li>
              <li><button onClick={() => setActivePage('returns')} className="hover:text-[#C5A66A] transition">Returns & Exchanges</button></li>
              <li><button onClick={() => setActivePage('privacy')} className="hover:text-[#C5A66A] transition">Privacy Policy</button></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-base text-[#C5A66A]">Botanical Newsletter</h4>
            <p className="text-xs text-[#FFFDF7]/80">Subscribe to receive skincare tips, VIP offers, and new release announcements.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to VERDÉLLE!'); }} className="space-y-2">
              <input 
                type="email" 
                required 
                placeholder="Enter your email" 
                className="w-full bg-[#273622] border border-[#66764D] rounded-xl px-4 py-2.5 text-sm text-[#FFFDF7] placeholder-[#A7B49A] outline-none focus:border-[#C5A66A]"
              />
              <button 
                type="submit" 
                className="w-full py-2.5 bg-[#C5A66A] text-[#34452D] rounded-xl font-bold text-xs tracking-wider hover:bg-[#FFFDF7] transition shadow flex items-center justify-center gap-2"
              >
                <span>SUBSCRIBE</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FFFDF7]/60 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} VERDÉLLE Skincare. All rights reserved. Nature meets science.</p>
          <div className="flex gap-6">
            <button onClick={() => setActivePage('privacy')} className="hover:text-[#C5A66A]">Privacy</button>
            <button onClick={() => setActivePage('shipping')} className="hover:text-[#C5A66A]">Terms</button>
            <button onClick={() => setActivePage('faqs')} className="hover:text-[#C5A66A]">Support</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
