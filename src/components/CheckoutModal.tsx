import React, { useState } from 'react';
import { X, ShieldCheck, MessageCircle, CheckCircle2, Sparkles, ShoppingBag } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, CustomerDetails } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [details, setDetails] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    city: '',
    address: '',
    notes: '',
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 5000 || subtotal === 0 ? 0 : 300;
  const total = subtotal + shipping;

  const handleWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.fullName || !details.phone || !details.city || !details.address) {
      alert('Please fill in all required customer details.');
      return;
    }

    // Trigger celebration confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    setOrderPlaced(true);

    // Build WhatsApp message
    let message = `🌿 *NEW ORDER — VERDÉLLE LUXURY SKINCARE* 🌿\n\n`;
    message += `👤 *Customer Details:*\n`;
    message += `• Name: ${details.fullName}\n`;
    message += `• Phone: ${details.phone}\n`;
    message += `• City: ${details.city}\n`;
    message += `• Address: ${details.address}\n`;
    if (details.notes) message += `• Notes: ${details.notes}\n`;

    message += `\n🛒 *Order Items:*\n`;
    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.product.name}* x ${item.quantity} = Rs. ${(item.product.price * item.quantity).toLocaleString()}\n`;
    });

    message += `\n💰 *Billing Summary:*\n`;
    message += `• Subtotal: Rs. ${subtotal.toLocaleString()}\n`;
    message += `• Shipping: ${shipping === 0 ? 'FREE' : `Rs. ${shipping.toLocaleString()}`}\n`;
    message += `• *Total Amount: Rs. ${total.toLocaleString()}*\n\n`;
    message += `_Thank you for shopping with VERDÉLLE! Nature meets science._`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '923001234567'; // Configurable WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp after brief delay
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      onClearCart();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-[#FFFDF7] w-full max-w-2xl rounded-3xl shadow-2xl border border-[#E9E1D1] overflow-hidden relative my-8">
        
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FFFDF7] text-[#34452D] hover:bg-[#34452D] hover:text-[#FFFDF7] flex items-center justify-center transition shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {orderPlaced ? (
          <div className="p-12 text-center space-y-6">
            <div className="w-20 h-20 bg-[#66764D] text-[#FFFDF7] rounded-full flex items-center justify-center mx-auto shadow-xl animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-[#34452D]">Order Generated Successfully!</h2>
            <p className="text-base text-[#66764D] max-w-md mx-auto">
              Redirecting you to WhatsApp with your complete order details for instant confirmation with our botanical concierge.
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-8 py-3.5 bg-[#34452D] text-[#FFFDF7] rounded-full font-medium tracking-wider hover:bg-[#66764D] transition shadow"
              >
                Return to Store
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-10">
            <div className="text-center mb-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">Secure Checkout</span>
              <h2 className="font-serif text-3xl font-bold text-[#34452D] mt-1">Complete Your Order</h2>
              <p className="text-xs text-[#66764D] mt-1">Place your order directly via WhatsApp for lightning-fast customer care.</p>
            </div>

            <form onSubmit={handleWhatsAppOrder} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#34452D] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ayesha Khan"
                    value={details.fullName}
                    onChange={(e) => setDetails({ ...details, fullName: e.target.value })}
                    className="w-full bg-[#F7F4E9] border border-[#E9E1D1] rounded-xl px-4 py-3 text-sm text-[#34452D] outline-none focus:border-[#34452D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#34452D] mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0300 1234567"
                    value={details.phone}
                    onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                    className="w-full bg-[#F7F4E9] border border-[#E9E1D1] rounded-xl px-4 py-3 text-sm text-[#34452D] outline-none focus:border-[#34452D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#34452D] mb-1">City *</label>
                <input
                  type="text"
                  required
                  placeholder="Lahore, Karachi, Islamabad..."
                  value={details.city}
                  onChange={(e) => setDetails({ ...details, city: e.target.value })}
                  className="w-full bg-[#F7F4E9] border border-[#E9E1D1] rounded-xl px-4 py-3 text-sm text-[#34452D] outline-none focus:border-[#34452D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#34452D] mb-1">Complete Delivery Address *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="House #, Street name, Area, Landmark"
                  value={details.address}
                  onChange={(e) => setDetails({ ...details, address: e.target.value })}
                  className="w-full bg-[#F7F4E9] border border-[#E9E1D1] rounded-xl px-4 py-3 text-sm text-[#34452D] outline-none focus:border-[#34452D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#34452D] mb-1">Delivery Instructions (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Call before delivery"
                  value={details.notes}
                  onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                  className="w-full bg-[#F7F4E9] border border-[#E9E1D1] rounded-xl px-4 py-3 text-sm text-[#34452D] outline-none focus:border-[#34452D]"
                />
              </div>

              {/* Order Summary Box */}
              <div className="bg-[#F7F4E9] p-5 rounded-2xl border border-[#E9E1D1] space-y-2">
                <div className="flex justify-between text-xs font-bold text-[#34452D] uppercase tracking-wider mb-2 pb-2 border-b border-[#E9E1D1]">
                  <span>Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span>Price</span>
                </div>
                {cart.map(item => (
                  <div key={item.product.id} className="flex justify-between text-xs text-[#34452D]/80">
                    <span className="line-clamp-1">{item.product.name} x {item.quantity}</span>
                    <span className="font-serif font-bold">Rs. {(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#E9E1D1] flex justify-between text-xs text-[#34452D]">
                  <span>Shipping</span>
                  <span className="font-serif font-bold">{shipping === 0 ? 'FREE' : `Rs. ${shipping.toLocaleString()}`}</span>
                </div>
                <div className="pt-2 border-t border-[#E9E1D1] flex justify-between text-base font-bold text-[#34452D]">
                  <span>Total Amount</span>
                  <span className="font-serif text-xl">Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#25D366] text-white rounded-full font-bold tracking-wider hover:bg-[#20ba5a] transition shadow-xl flex items-center justify-center gap-3 text-base"
              >
                <MessageCircle className="w-6 h-6 fill-current" />
                <span>PLACE ORDER ON WHATSAPP</span>
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
