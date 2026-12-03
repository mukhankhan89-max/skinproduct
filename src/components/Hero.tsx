import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Leaf, Globe, Award } from 'lucide-react';
import { Product } from '../types';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroProps {
  onShopNow: () => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
}

export const Hero: React.FC<HeroProps> = ({ onShopNow, onSelectProduct, products }) => {
  const heroProduct = products.find(p => p.id === 'centella-calming-toner') || products[0];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F7F4E9] to-[#FFFDF7] py-8 lg:py-14">
      {/* Decorative botanical light rays and background glow */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#A7B49A]/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#C5A66A]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A7B49A]/20 border border-[#A7B49A]/40 text-[#34452D] text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A66A]" />
              <span>Clean Ingredients. Real Results.</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#34452D] font-normal leading-[1.15]">
              Hydrate. <br />
              Restore. <br />
              <span className="italic font-light text-[#66764D]">Glow Naturally.</span>
            </h1>

            <p className="text-[#34452D]/80 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-sans leading-relaxed">
              Effective skincare made with clean, carefully selected natural ingredients your skin will love. Formulated for ultimate radiance and skin barrier repair.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onShopNow}
                className="w-full sm:w-auto px-8 py-4 bg-[#34452D] text-[#FFFDF7] rounded-full font-medium tracking-wider hover:bg-[#66764D] transition shadow-lg flex items-center justify-center gap-3 group"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 border-t border-[#E9E1D1]">
              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="w-10 h-10 rounded-full bg-[#A7B49A]/30 flex items-center justify-center text-[#34452D]">
                  <Leaf className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-[#34452D]">Natural</h4>
                  <p className="text-[11px] text-[#66764D]">Ingredients</p>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="w-10 h-10 rounded-full bg-[#A7B49A]/30 flex items-center justify-center text-[#34452D]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-[#34452D]">Clinically</h4>
                  <p className="text-[11px] text-[#66764D]">Proven</p>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="w-10 h-10 rounded-full bg-[#A7B49A]/30 flex items-center justify-center text-[#34452D]">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-[#34452D]">Cruelty</h4>
                  <p className="text-[11px] text-[#66764D]">Free</p>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="w-10 h-10 rounded-full bg-[#A7B49A]/30 flex items-center justify-center text-[#34452D]">
                  <Globe className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-[#34452D]">Fast Delivery</h4>
                  <p className="text-[11px] text-[#66764D]">Nationwide</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Visual with 3D Floating Product Showcase */}
          <div className="lg:col-span-5 relative flex justify-center -mt-4 lg:-mt-10">
            <div className="relative w-full max-w-lg">
              <Hero3DCanvas products={products} onSelectProduct={onSelectProduct} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
