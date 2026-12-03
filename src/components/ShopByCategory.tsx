import React from 'react';
import { ArrowRight } from 'lucide-react';
import { categories } from '../data/products';

interface ShopByCategoryProps {
  onSelectCategory: (categoryName: string) => void;
}

export const ShopByCategory: React.FC<ShopByCategoryProps> = ({ onSelectCategory }) => {
  return (
    <section className="py-16 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">Curated Categories</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#34452D] mt-1">Shop By Category</h2>
          </div>
          <button 
            onClick={() => onSelectCategory('All')}
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-medium text-[#34452D] hover:text-[#66764D] transition group"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => onSelectCategory(cat.name)}
              className="group relative bg-[#F7F4E9] rounded-2xl p-4 sm:p-5 text-center cursor-pointer border border-[#E9E1D1] hover:border-[#66764D]/50 hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-between overflow-hidden"
            >
              {/* Botanical Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#34452D]/10 to-transparent opacity-0 group-hover:opacity-100 transition" />

              <div className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto mb-4 rounded-xl overflow-hidden shadow-md bg-[#FFFDF7]">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="relative z-10 w-full">
                <h3 className="font-serif font-bold text-[#34452D] text-base sm:text-lg mb-0.5">{cat.name}</h3>
                <p className="text-xs text-[#66764D] mb-3">{cat.count}</p>
                <div className="inline-flex items-center gap-1 text-xs font-medium text-[#34452D] group-hover:text-[#66764D] transition">
                  <span>Shop Now</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
