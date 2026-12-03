import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface CollectionsSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  wishlist: string[];
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlist,
}) => {
  const collectionsList = ['Cleansers', 'Serums', 'Moisturizers', 'Sunscreens', 'Face Masks', 'Facial Oils'];

  return (
    <section className="py-16 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">Signature Botanical Lines</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#34452D] mt-1 mb-3">Explore Our Collections</h2>
          <p className="text-[#34452D]/80 text-sm sm:text-base">
            Meticulously crafted skincare collections designed to target every skin need with nature and science.
          </p>
        </div>

        {collectionsList.map((collectionName) => {
          const colProducts = products.filter(p => p.category === collectionName);
          if (colProducts.length === 0) return null;

          return (
            <div key={collectionName} className="space-y-6 pt-4 border-t border-[#E9E1D1]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#34452D]">{collectionName}</h3>
                  <p className="text-xs text-[#66764D]">{colProducts.length} premium formulations available</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {colProducts.map(product => (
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
          );
        })}
      </div>
    </section>
  );
};
