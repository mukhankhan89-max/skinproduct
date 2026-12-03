import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, ShoppingBag, ArrowRight, Bot, User, Check, Eye } from 'lucide-react';
import { Product, CartItem, ActivePage } from '../types';

interface AIChatbotProps {
  products: Product[];
  cart: CartItem[];
  onAddToCart: (product: Product, quantity: number) => void;
  onUpdateCartQuantity: (productId: string, quantity: number) => void;
  onRemoveCartItem: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  setActivePage: (page: ActivePage) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
}

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  products?: Product[];
  showCart?: boolean;
}

export const AIChatbot: React.FC<AIChatbotProps> = ({
  products,
  cart,
  onAddToCart,
  onUpdateCartQuantity,
  onRemoveCartItem,
  onSelectProduct,
  setActivePage,
  setIsCartOpen,
  setIsCheckoutOpen,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: 'Sat Sri Akal / Assalam-o-Alaikum! 🌿 I am your VERDÉLLE Botanical AI Assistant. Ask me to recommend skincare, show serums, check your cart, or open checkout. (You can type in English, Urdu, or Roman Urdu like "Mujhe serum dikhao" or "Dry skin ke liye best moisturizer batao").'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [isOpen, messages]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const newMsg: Message = { id: Date.now().toString(), sender: 'user', text: userText };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      processUserQuery(userText);
      setIsTyping(false);
    }, 600);
  };

  const processUserQuery = (query: string) => {
    const q = query.toLowerCase();
    let botResponse = "";
    let matchedProducts: Product[] = [];
    let showCartState = false;

    // Cart commands
    if (q.includes('cart') || q.includes('bag') || q.includes('mera cart') || q.includes('kya hai')) {
      showCartState = true;
      if (cart.length === 0) {
        botResponse = "Your shopping bag is currently empty. Here are our top bestselling cleansers and serums you can explore:";
        matchedProducts = products.filter(p => p.isBestseller).slice(0, 2);
      } else {
        const total = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
        botResponse = `You have ${cart.reduce((s, i) => s + i.quantity, 0)} items in your cart. Subtotal is Rs. ${total.toLocaleString()}.`;
      }
    }
    // Checkout commands
    else if (q.includes('checkout') || q.includes('order') || q.includes('buy') || q.includes('khareedna')) {
      if (cart.length === 0) {
        botResponse = "Your cart is empty! Please add some botanical products before checking out.";
      } else {
        botResponse = "Opening secure WhatsApp checkout for you now...";
        setIsCheckoutOpen(true);
      }
    }
    // Shop / browse commands
    else if (q.includes('shop') || q.includes('products') || q.includes('sare') || q.includes('collection')) {
      setActivePage('shop');
      botResponse = "I've opened our full Shop collection for you! Take a look at our luxury botanical line:";
      matchedProducts = products.slice(0, 4);
    }
    // Best sellers
    else if (q.includes('bestseller') || q.includes('popular') || q.includes('top')) {
      setActivePage('bestsellers');
      botResponse = "Here are our customer-favorite bestseller skincare rituals:";
      matchedProducts = products.filter(p => p.isBestseller);
    }
    // Dry skin / hydration
    else if (q.includes('dry') || q.includes('hydration') || q.includes('hydrate') || q.includes('paani') || q.includes('moisturizer')) {
      matchedProducts = products.filter(p => p.category === 'Moisturizers' || p.category === 'Serums' || p.id.includes('hydration'));
      botResponse = "For dry skin and intense hydration, our Deep Hydration Water Cream and Hyaluronic Serum are clinically proven to lock in moisture barrier lipids:";
    }
    // Oily / acne / pores / niacinamide
    else if (q.includes('oily') || q.includes('acne') || q.includes('pore') || q.includes('niacinamide') || q.includes('pimple')) {
      matchedProducts = products.filter(p => p.id.includes('niacinamide') || p.id.includes('cleanser') || p.id.includes('matcha'));
      botResponse = "For oily skin, blemishes, and enlarged pores, our Niacinamide 10% Serum and Purifying Gel Cleanser balance sebum and clarify skin:";
    }
    // Serums
    else if (q.includes('serum') || q.includes('vitamin c') || q.includes('glow')) {
      matchedProducts = products.filter(p => p.category === 'Serums');
      botResponse = "Here are our high-potency botanical serums for radiant glow and barrier repair:";
    }
    // Cleansers
    else if (q.includes('cleanser') || q.includes('face wash') || q.includes('wash')) {
      matchedProducts = products.filter(p => p.category === 'Cleansers');
      botResponse = "Here are our refreshing botanical cleansers:";
    }
    // Sunscreen
    else if (q.includes('sunscreen') || q.includes('spf') || q.includes('sun')) {
      matchedProducts = products.filter(p => p.category === 'Sunscreens');
      botResponse = "Protect your skin with our invisible daily broad spectrum SPF 50 sunscreens:";
    }
    // General greeting
    else if (q.includes('hello') || q.includes('hi') || q.includes('salam') || q.includes('hey')) {
      botResponse = "Hello! How can I assist you with VERDÉLLE luxury botanical skincare today? You can ask for recommendations based on skin type or budget.";
      matchedProducts = products.slice(0, 2);
    }
    // Budget or general search fallback
    else {
      const found = products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
      if (found.length > 0) {
        matchedProducts = found.slice(0, 3);
        botResponse = `Here are the products matching "${query}":`;
      } else {
        botResponse = "I can help you find cleansers, serums, moisturizers, or check your cart. Try asking: 'Dry skin ke liye best product batao' or 'Show serums'.";
        matchedProducts = products.filter(p => p.isBestseller).slice(0, 2);
      }
    }

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: botResponse,
      products: matchedProducts.length > 0 ? matchedProducts : undefined,
      showCart: showCartState
    };

    setMessages(prev => [...prev, botMsg]);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-40 bg-[#34452D] text-[#FFFDF7] p-4 rounded-full shadow-2xl hover:bg-[#66764D] hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="AI Skincare Assistant"
      >
        <Sparkles className="w-6 h-6 text-[#C5A66A] animate-pulse" />
        <span className="absolute left-full ml-3 bg-[#FFFDF7] text-[#34452D] text-xs font-serif font-bold px-3 py-1.5 rounded-xl shadow-lg border border-[#E9E1D1] opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap">
          AI Botanical Assistant 🌿
        </span>
      </button>

      {/* Chat Popup Window */}
      {isOpen && (
        <div className="fixed bottom-24 left-6 z-50 w-full max-w-sm sm:max-w-md bg-[#FFFDF7] rounded-3xl shadow-2xl border border-[#E9E1D1] flex flex-col h-[550px] overflow-hidden animate-fadeIn">
          
          {/* Header */}
          <div className="p-4 bg-[#34452D] text-[#FFFDF7] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#C5A66A] text-[#34452D] flex items-center justify-center font-bold shadow">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm tracking-wide">VERDÉLLE AI Concierge</h3>
                <span className="text-[10px] text-[#A7B49A] flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Online • English / Urdu
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 transition text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F7F4E9]/50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm ${
                  msg.sender === 'user' 
                    ? 'bg-[#34452D] text-[#FFFDF7] rounded-br-none shadow' 
                    : 'bg-[#FFFDF7] text-[#34452D] rounded-bl-none shadow-md border border-[#E9E1D1]'
                }`}>
                  <p className="leading-relaxed">{msg.text}</p>

                  {/* Product Cards inside chatbot */}
                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-3 space-y-2.5 pt-2 border-t border-[#E9E1D1]">
                      {msg.products.map(prod => (
                        <div key={prod.id} className="bg-[#F7F4E9] p-2.5 rounded-xl border border-[#E9E1D1] flex items-center gap-3">
                          <img src={prod.image} alt={prod.name} className="w-12 h-12 object-cover rounded-lg bg-white" />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-serif font-bold text-xs text-[#34452D] truncate">{prod.name}</h4>
                            <span className="font-serif text-xs font-bold text-[#66764D]">Rs. {prod.price.toLocaleString()}</span>
                          </div>
                          <div className="flex gap-1">
                            <button
                              onClick={() => { onSelectProduct(prod); setIsOpen(false); }}
                              className="p-1.5 bg-[#FFFDF7] text-[#34452D] rounded-lg border border-[#E9E1D1] hover:bg-[#34452D] hover:text-[#FFFDF7] transition"
                              title="View Details"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => onAddToCart(prod, 1)}
                              className="p-1.5 bg-[#34452D] text-[#FFFDF7] rounded-lg hover:bg-[#66764D] transition"
                              title="Add to Cart"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Show Cart button if cart command */}
                  {msg.showCart && (
                    <div className="mt-3 pt-2 border-t border-[#E9E1D1] flex gap-2">
                      <button
                        onClick={() => { setIsCartOpen(true); setIsOpen(false); }}
                        className="flex-1 py-2 bg-[#34452D] text-[#FFFDF7] rounded-lg text-xs font-semibold"
                      >
                        Open Cart Bag
                      </button>
                      <button
                        onClick={() => { setIsCheckoutOpen(true); setIsOpen(false); }}
                        className="flex-1 py-2 bg-[#C5A66A] text-[#34452D] rounded-lg text-xs font-semibold"
                      >
                        Checkout Now
                      </button>
                    </div>
                  )}

                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[#FFFDF7] p-3 rounded-2xl rounded-bl-none shadow border border-[#E9E1D1] text-xs text-[#34452D] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#66764D] animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-[#66764D] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-[#66764D] animate-bounce [animation-delay:0.4s]" />
                  <span className="ml-1 text-[11px] text-[#66764D]">VERDÉLLE AI is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <form onSubmit={handleSend} className="p-3 bg-[#FFFDF7] border-t border-[#E9E1D1] flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask e.g. 'Dry skin serum' or 'Cart'..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-[#F7F4E9] border border-[#E9E1D1] rounded-full px-4 py-2.5 text-xs text-[#34452D] outline-none focus:border-[#34452D]"
            />
            <button
              type="submit"
              className="p-2.5 bg-[#34452D] text-[#FFFDF7] rounded-full hover:bg-[#66764D] transition shadow"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
};
