import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface NewArrivalBannerProps {
  onShopNow: () => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
}

export const NewArrivalBanner: React.FC<NewArrivalBannerProps> = ({ onShopNow, onSelectProduct, products }) => {
  const featuredProduct = products.find(p => p.id === 'deep-hydration-water-cream') || products[0];

  return (
    <section className="py-16 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#34452D] to-[#66764D] text-[#FFFDF7] shadow-2xl p-8 sm:p-12 lg:p-16">
          
          {/* Background image overlay */}
          <div className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none">
            <img 
              src="/public/assets/aistudio/image_0df4d810.png" 
              alt="New Arrival Background" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFDF7]/20 backdrop-blur-md text-[#FFFDF7] text-xs font-semibold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A66A]" />
                <span>New Arrival Ritual</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
                Healthy Skin. <br />
                <span className="italic font-light text-[#C5A66A]">Happy You.</span>
              </h2>

              <p className="text-[#FFFDF7]/90 text-base sm:text-lg max-w-xl font-sans">
                Hydration, repair and glow in every drop. Experience our newest synergistic botanical formulations designed to transform your daily skincare routine.
              </p>

              <div className="pt-2">
                <button
                  onClick={onShopNow}
                  className="px-8 py-4 bg-[#FFFDF7] text-[#34452D] hover:bg-[#C5A66A] hover:text-[#FFFDF7] rounded-full font-medium tracking-wider transition shadow-lg flex items-center gap-3 group"
                >
                  <span>SHOP NOW</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </button>
              </div>
            </div>

            {/* Featured Product Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div 
                onClick={() => onSelectProduct(featuredProduct)}
                className="bg-[#FFFDF7]/95 backdrop-blur-md rounded-2xl p-6 text-[#34452D] shadow-2xl max-w-sm w-full cursor-pointer hover:scale-105 transition duration-300 border border-[#E9E1D1]"
              >
                <div className="relative h-56 rounded-xl overflow-hidden mb-4 bg-[#F7F4E9]">
                  <img 
                    src={featuredProduct.image} 
                    alt={featuredProduct.name} 
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-[#34452D] text-[#FFFDF7] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                    Best Seller
                  </span>
                </div>
                <h3 className="font-serif font-bold text-xl mb-1">{featuredProduct.name}</h3>
                <p className="text-xs text-[#66764D] mb-3">{featuredProduct.subtitle}</p>
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-lg">Rs. {featuredProduct.price.toLocaleString()}</span>
                  <span className="text-xs font-semibold text-[#66764D] underline">View Details &rarr;</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
