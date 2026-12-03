import React from 'react';
import { Star, Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  isWishlisted: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  return (
    <div 
      onClick={() => onSelectProduct(product)}
      className="group bg-[#FFFDF7] rounded-2xl border border-[#E9E1D1] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer relative"
    >
      {/* Badge & Wishlist button */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        {product.badge ? (
          <span className="px-3 py-1 bg-[#34452D] text-[#FFFDF7] text-[10px] font-bold uppercase tracking-wider rounded-full shadow pointer-events-auto">
            {product.badge}
          </span>
        ) : <div />}
        
        <button
          onClick={(e) => onToggleWishlist(product.id, e)}
          className={`p-2 rounded-full backdrop-blur-md transition shadow pointer-events-auto ${
            isWishlisted 
              ? 'bg-[#34452D] text-[#FFFDF7]' 
              : 'bg-[#FFFDF7]/80 text-[#34452D] hover:bg-[#34452D] hover:text-[#FFFDF7]'
          }`}
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current text-[#C5A66A]' : ''}`} />
        </button>
      </div>

      {/* Product Image */}
      <div className="relative w-full h-64 sm:h-72 bg-[#F7F4E9] overflow-hidden flex items-center justify-center p-4">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500 rounded-xl"
        />
        
        {/* Quick view hover overlay */}
        <div className="absolute inset-x-0 bottom-3 flex justify-center opacity-0 group-hover:opacity-100 transition duration-300 px-4">
          <button 
            onClick={(e) => { e.stopPropagation(); onSelectProduct(product); }}
            className="w-full py-2.5 bg-[#FFFDF7]/90 backdrop-blur-md text-[#34452D] hover:bg-[#34452D] hover:text-[#FFFDF7] rounded-xl text-xs font-semibold tracking-wider transition shadow-md flex items-center justify-center gap-2"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>QUICK VIEW</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5 flex-1 flex flex-col justify-between bg-[#FFFDF7]">
        <div>
          <div className="flex items-center justify-between text-xs text-[#66764D] mb-1">
            <span>{product.category}</span>
            <div className="flex items-center gap-1 text-[#C5A66A]">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-semibold text-[#34452D]">{product.rating}</span>
              <span className="text-[#34452D]/60">({product.reviewsCount})</span>
            </div>
          </div>

          <h3 className="font-serif font-bold text-lg text-[#34452D] group-hover:text-[#66764D] transition line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-[#66764D] mb-3 line-clamp-1">{product.subtitle}</p>
        </div>

        <div className="pt-3 border-t border-[#E9E1D1] flex items-center justify-between">
          <div>
            <span className="font-serif font-bold text-lg text-[#34452D]">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="block text-xs text-[#34452D]/50 line-through">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={(e) => onAddToCart(product, e)}
            className="p-3 bg-[#34452D] text-[#FFFDF7] hover:bg-[#66764D] rounded-full transition shadow flex items-center justify-center group-hover:scale-105"
            aria-label="Add to Cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
