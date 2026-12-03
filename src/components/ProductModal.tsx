import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  isWishlisted: boolean;
  onSelectRelated: (product: Product) => void;
  allProducts: Product[];
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onSelectRelated,
  allProducts,
}) => {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'ingredients' | 'howto'>('details');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-[#FFFDF7] w-full max-w-5xl rounded-3xl shadow-2xl border border-[#E9E1D1] overflow-hidden relative my-8">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FFFDF7]/90 text-[#34452D] hover:bg-[#34452D] hover:text-[#FFFDF7] flex items-center justify-center transition shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Image Gallery */}
          <div className="lg:col-span-6 bg-[#F7F4E9] p-6 sm:p-8 flex flex-col justify-between">
            <div className="relative w-full h-80 sm:h-96 rounded-2xl overflow-hidden bg-[#FFFDF7] shadow-inner mb-4">
              <img 
                src={selectedImage} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#34452D] text-[#FFFDF7] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Thumbnail switcher */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 justify-center">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition ${selectedImage === img ? 'border-[#34452D] scale-105' : 'border-transparent opacity-70'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-[#E9E1D1] text-center">
              <div className="flex flex-col items-center">
                <ShieldCheck className="w-5 h-5 text-[#66764D] mb-1" />
                <span className="text-[11px] font-semibold text-[#34452D]">Authentic & Pure</span>
              </div>
              <div className="flex flex-col items-center">
                <Truck className="w-5 h-5 text-[#66764D] mb-1" />
                <span className="text-[11px] font-semibold text-[#34452D]">Fast Delivery</span>
              </div>
              <div className="flex flex-col items-center">
                <RefreshCw className="w-5 h-5 text-[#66764D] mb-1" />
                <span className="text-[11px] font-semibold text-[#34452D]">Easy Returns</span>
              </div>
            </div>
          </div>

          {/* Right Product Details Content */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">{product.category}</span>
                <div className="flex items-center gap-1 text-[#C5A66A]">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-[#34452D]">{product.rating}</span>
                  <span className="text-[#34452D]/60 text-xs">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#34452D] mb-1">{product.name}</h2>
                <p className="text-sm text-[#66764D] font-medium">{product.subtitle}</p>
              </div>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="font-serif text-3xl font-bold text-[#34452D]">Rs. {product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="text-base text-[#34452D]/50 line-through">Rs. {product.originalPrice.toLocaleString()}</span>
                )}
                {product.discount && (
                  <span className="px-2.5 py-0.5 bg-[#A7B49A]/30 text-[#34452D] text-xs font-bold rounded-full">
                    {product.discount}
                  </span>
                )}
              </div>

              <p className="text-sm text-[#34452D]/80 leading-relaxed pt-2">
                {product.description}
              </p>

              {/* Tabs Navigation */}
              <div className="flex border-b border-[#E9E1D1] pt-4">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-2 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition ${activeTab === 'details' ? 'border-[#34452D] text-[#34452D]' : 'border-transparent text-[#66764D]'}`}
                >
                  Benefits & Skin Type
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-2 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition ${activeTab === 'ingredients' ? 'border-[#34452D] text-[#34452D]' : 'border-transparent text-[#66764D]'}`}
                >
                  Ingredients
                </button>
                <button
                  onClick={() => setActiveTab('howto')}
                  className={`pb-2 px-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition ${activeTab === 'howto' ? 'border-[#34452D] text-[#34452D]' : 'border-transparent text-[#66764D]'}`}
                >
                  How To Use
                </button>
              </div>

              {/* Tab Content */}
              <div className="py-3 text-xs sm:text-sm text-[#34452D]/90 space-y-3">
                {activeTab === 'details' && (
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-[#34452D] mb-1">Key Benefits:</h4>
                      <ul className="list-disc list-inside space-y-1 text-[#66764D]">
                        {product.benefits.map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    </div>
                    <div className="pt-2">
                      <span className="font-semibold text-[#34452D]">Skin Type: </span>
                      <span className="text-[#66764D]">{product.skinType.join(', ')}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#34452D]">Target Concerns: </span>
                      <span className="text-[#66764D]">{product.skinConcerns.join(', ')}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#34452D]">Volume: </span>
                      <span className="text-[#66764D]">{product.volume}</span>
                    </div>
                  </div>
                )}

                {activeTab === 'ingredients' && (
                  <div>
                    <h4 className="font-semibold text-[#34452D] mb-2">Botanical Active Ingredients:</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.ingredients.map((ing, i) => (
                        <span key={i} className="px-3 py-1 bg-[#F7F4E9] border border-[#E9E1D1] rounded-full text-xs font-medium text-[#34452D]">
                          🌿 {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'howto' && (
                  <div className="bg-[#F7F4E9] p-4 rounded-xl border border-[#E9E1D1]">
                    <h4 className="font-semibold text-[#34452D] mb-1">Ritual Application:</h4>
                    <p className="text-[#66764D] leading-relaxed">{product.howToUse}</p>
                  </div>
                )}
              </div>

              {/* Quantity and Actions */}
              <div className="pt-4 space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#34452D]">Quantity</span>
                  <div className="flex items-center border border-[#E9E1D1] rounded-full bg-[#F7F4E9]">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 font-bold text-[#34452D] hover:bg-[#E9E1D1] rounded-l-full transition"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 font-serif font-bold text-[#34452D]">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 font-bold text-[#34452D] hover:bg-[#E9E1D1] rounded-r-full transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleAdd}
                    className={`flex-1 py-4 rounded-full font-medium tracking-wider transition shadow-lg flex items-center justify-center gap-2 ${
                      addedSuccess 
                        ? 'bg-[#66764D] text-[#FFFDF7]' 
                        : 'bg-[#34452D] text-[#FFFDF7] hover:bg-[#66764D]'
                    }`}
                  >
                    {addedSuccess ? (
                      <>
                        <Check className="w-5 h-5" />
                        <span>ADDED TO BAG</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" />
                        <span>ADD TO BAG — Rs. {(product.price * quantity).toLocaleString()}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={(e) => onToggleWishlist(product.id, e)}
                    className={`p-4 rounded-full border transition ${
                      isWishlisted 
                        ? 'bg-[#34452D] text-[#FFFDF7] border-[#34452D]' 
                        : 'bg-[#F7F4E9] text-[#34452D] border-[#E9E1D1] hover:bg-[#34452D] hover:text-[#FFFDF7]'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current text-[#C5A66A]' : ''}`} />
                  </button>
                </div>
              </div>

            </div>

            {/* Related products recommendation inside modal */}
            {relatedProducts.length > 0 && (
              <div className="pt-6 mt-6 border-t border-[#E9E1D1]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#66764D] mb-3">Pair With</h4>
                <div className="grid grid-cols-3 gap-3">
                  {relatedProducts.map(rel => (
                    <div 
                      key={rel.id}
                      onClick={() => { setSelectedImage(rel.image); onSelectRelated(rel); }}
                      className="bg-[#F7F4E9] p-2 rounded-xl cursor-pointer hover:border-[#34452D] border border-transparent transition text-center"
                    >
                      <img src={rel.image} alt={rel.name} className="w-full h-20 object-cover rounded-lg mb-1" />
                      <p className="font-serif font-bold text-xs text-[#34452D] line-clamp-1">{rel.name}</p>
                      <span className="text-[10px] text-[#66764D]">Rs. {rel.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
};
