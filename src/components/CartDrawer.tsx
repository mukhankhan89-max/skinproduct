import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 5000 || subtotal === 0 ? 0 : 300;
  const total = subtotal + shipping;
  const freeShippingThreshold = 5000;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFDF7] shadow-2xl flex flex-col border-l border-[#E9E1D1]">
          
          {/* Header */}
          <div className="p-6 bg-[#34452D] text-[#FFFDF7] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C5A66A]" />
              <h2 className="font-serif text-lg tracking-wide">Your Shopping Bag ({cart.reduce((s, i) => s + i.quantity, 0)})</h2>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10 transition">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-[#F7F4E9] p-4 border-b border-[#E9E1D1]">
            <div className="flex items-center justify-between text-xs font-semibold text-[#34452D] mb-1.5">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A66A]" />
                {subtotal >= freeShippingThreshold 
                  ? 'You qualify for Free Shipping!' 
                  : `Add Rs. ${(freeShippingThreshold - subtotal).toLocaleString()} more for Free Shipping`}
              </span>
              <span>{Math.round(progressToFreeShipping)}%</span>
            </div>
            <div className="w-full bg-[#E9E1D1] h-2 rounded-full overflow-hidden">
              <div 
                className="bg-[#66764D] h-full transition-all duration-500 rounded-full" 
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F7F4E9] text-[#66764D] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#34452D]">Your bag is empty</h3>
                <p className="text-sm text-[#66764D] max-w-xs mx-auto">Explore our botanical cleansers, serums, and luxury creams to start your ritual.</p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#34452D] text-[#FFFDF7] rounded-full text-xs font-medium tracking-wider hover:bg-[#66764D] transition shadow"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.product.id} className="flex gap-4 p-4 rounded-2xl bg-[#F7F4E9] border border-[#E9E1D1] items-center">
                  <img src={item.product.image} alt={item.product.name} className="w-20 h-20 object-cover rounded-xl bg-white" />
                  
                  <div className="flex-1">
                    <h4 className="font-serif font-bold text-[#34452D] text-sm line-clamp-1">{item.product.name}</h4>
                    <p className="text-xs text-[#66764D] mb-2">Rs. {item.product.price.toLocaleString()}</p>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-[#E9E1D1] rounded-full bg-white">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-0.5 font-bold text-[#34452D] hover:bg-[#F7F4E9] rounded-l-full"
                        >
                          -
                        </button>
                        <span className="px-3 py-0.5 text-xs font-bold text-[#34452D]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-0.5 font-bold text-[#34452D] hover:bg-[#F7F4E9] rounded-r-full"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-red-500 hover:text-red-700 p-1 transition"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-serif font-bold text-[#34452D]">
                      Rs. {(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#F7F4E9] border-t border-[#E9E1D1] space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#34452D]/80">
                  <span>Subtotal</span>
                  <span className="font-serif font-bold">Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#34452D]/80">
                  <span>Shipping</span>
                  <span className="font-serif font-bold">
                    {shipping === 0 ? 'FREE' : `Rs. ${shipping.toLocaleString()}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#34452D] pt-2 border-t border-[#E9E1D1]">
                  <span>Total</span>
                  <span className="font-serif text-xl">Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => { onClose(); onOpenCheckout(); }}
                className="w-full py-4 bg-[#34452D] text-[#FFFDF7] rounded-full font-medium tracking-wider hover:bg-[#66764D] transition shadow-xl flex items-center justify-center gap-3"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
