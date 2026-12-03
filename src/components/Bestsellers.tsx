import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface BestsellersProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  wishlist: string[];
}

export const Bestsellers: React.FC<BestsellersProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlist,
}) => {
  const bestsellerProducts = products.filter(p => p.isBestseller);

  return (
    <section className="py-16 bg-[#F7F4E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">Customer Favorites</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#34452D] mt-1 mb-3">Our Best Sellers</h2>
          <p className="text-[#34452D]/80 text-sm sm:text-base">
            Discover the award-winning botanical rituals loved by thousands for visible, healthy glowing skin.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {bestsellerProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlist.includes(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
