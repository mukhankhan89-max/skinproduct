import React, { useState } from 'react';
import { Product, ActivePage } from '../types';
import { ProductCard } from './ProductCard';
import { Search, Mail, Phone, MapPin, Send, HelpCircle, ShieldCheck, Truck, RefreshCw, Leaf } from 'lucide-react';

interface PagesProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onToggleWishlist: (productId: string, e: React.MouseEvent) => void;
  wishlist: string[];
}

export const Pages: React.FC<PagesProps> = ({
  activePage,
  setActivePage,
  products,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlist,
}) => {
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');
  const [skinTypeFilter, setSkinTypeFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  // Filter products for Shop view
  let filteredProducts = products.filter(p => {
    if (selectedCategoryFilter !== 'All' && p.category !== selectedCategoryFilter) return false;
    if (skinTypeFilter !== 'All' && !p.skinType.includes(skinTypeFilter) && !p.skinType.includes('All Skin Types')) return false;
    return true;
  });

  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  if (activePage === 'shop') {
    return (
      <div className="py-12 bg-[#FFFDF7] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">Botanical Catalog</span>
            <h1 className="font-serif text-4xl text-[#34452D]">Shop All Skincare</h1>
            <p className="text-sm text-[#34452D]/80">Explore our complete range of science-backed botanical cleansers, serums, and luxury creams.</p>
          </div>

          {/* Filters Bar */}
          <div className="bg-[#F7F4E9] p-6 rounded-2xl border border-[#E9E1D1] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#66764D] mb-1">Category</label>
                <select
                  value={selectedCategoryFilter}
                  onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                  className="bg-[#FFFDF7] border border-[#E9E1D1] rounded-xl px-4 py-2 text-xs font-medium text-[#34452D] outline-none"
                >
                  <option value="All">All Categories</option>
                  <option value="Cleansers">Cleansers</option>
                  <option value="Serums">Serums</option>
                  <option value="Moisturizers">Moisturizers</option>
                  <option value="Sunscreens">Sunscreens</option>
                  <option value="Face Masks">Face Masks</option>
                  <option value="Facial Oils">Facial Oils</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#66764D] mb-1">Skin Type</label>
                <select
                  value={skinTypeFilter}
                  onChange={(e) => setSkinTypeFilter(e.target.value)}
                  className="bg-[#FFFDF7] border border-[#E9E1D1] rounded-xl px-4 py-2 text-xs font-medium text-[#34452D] outline-none"
                >
                  <option value="All">All Skin Types</option>
                  <option value="Dry">Dry Skin</option>
                  <option value="Oily">Oily Skin</option>
                  <option value="Sensitive">Sensitive</option>
                  <option value="Combination">Combination</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#66764D] mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FFFDF7] border border-[#E9E1D1] rounded-xl px-4 py-2 text-xs font-medium text-[#34452D] outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-[#F7F4E9] rounded-2xl border border-[#E9E1D1]">
              <p className="font-serif text-xl text-[#34452D]">No products found matching your filters.</p>
              <button 
                onClick={() => { setSelectedCategoryFilter('All'); setSkinTypeFilter('All'); }}
                className="mt-4 px-6 py-2.5 bg-[#34452D] text-[#FFFDF7] rounded-full text-xs font-medium"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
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
          )}

        </div>
      </div>
    );
  }

  if (activePage === 'about') {
    return (
      <div className="py-16 bg-[#FFFDF7] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">About VERDÉLLE</span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#34452D]">Nature Meets Science. <br /><span className="italic font-light text-[#66764D]">Healthy Skin, Naturally.</span></h1>
            <p className="text-base text-[#34452D]/80 leading-relaxed max-w-2xl mx-auto">
              Founded on the belief that skincare should be pure, potent, and grounded in botanical science, VERDÉLLE combines organic plant extracts with dermatological actives for ultimate skin barrier repair and glowing health.
            </p>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-80 sm:h-96">
            <img src="/public/assets/aistudio/image_d3b8f28d.png" alt="About Verdelle" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#34452D]/30 flex items-center justify-center p-6 text-center">
              <p className="font-serif text-2xl sm:text-3xl text-[#FFFDF7] max-w-xl italic">&ldquo;Pristine green tea, centella asiatica, and squalane formulated for radiant skin rituals.&rdquo;</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="bg-[#F7F4E9] p-6 rounded-2xl border border-[#E9E1D1] text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#34452D] text-[#FFFDF7] flex items-center justify-center mx-auto">
                <Leaf className="w-6 h-6 text-[#A7B49A]" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#34452D]">100% Botanical</h3>
              <p className="text-xs text-[#66764D] leading-relaxed">Sourced from organic botanical farms with strict cruelty-free and vegan standards.</p>
            </div>

            <div className="bg-[#F7F4E9] p-6 rounded-2xl border border-[#E9E1D1] text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#34452D] text-[#FFFDF7] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6 text-[#A7B49A]" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#34452D]">Science-Backed</h3>
              <p className="text-xs text-[#66764D] leading-relaxed">Dermatologist-tested active formulations proven to strengthen the skin moisture barrier.</p>
            </div>

            <div className="bg-[#F7F4E9] p-6 rounded-2xl border border-[#E9E1D1] text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#34452D] text-[#FFFDF7] flex items-center justify-center mx-auto">
                <Truck className="w-6 h-6 text-[#A7B49A]" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#34452D]">Sustainable Luxury</h3>
              <p className="text-xs text-[#66764D] leading-relaxed">Recyclable glass dropper bottles and cream jars designed for eco-conscious elegance.</p>
            </div>
          </div>

        </div>
      </div>
    );
  }

  if (activePage === 'contact') {
    return (
      <div className="py-16 bg-[#FFFDF7] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">Get In Touch</span>
            <h1 className="font-serif text-4xl text-[#34452D]">Contact Our Botanical Concierge</h1>
            <p className="text-sm text-[#34452D]/80">We are here to assist you with skincare recommendations and order inquiries.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-5 bg-[#F7F4E9] p-8 rounded-3xl border border-[#E9E1D1] space-y-6">
              <h3 className="font-serif text-xl font-bold text-[#34452D]">Reach Out Directly</h3>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#34452D] text-[#FFFDF7] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#34452D]">Email Us</h4>
                  <p className="text-sm text-[#66764D]">concierge@verdelle.skin</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#34452D] text-[#FFFDF7] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#34452D]">WhatsApp / Phone</h4>
                  <p className="text-sm text-[#66764D]">+92 300 1234567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#34452D] text-[#FFFDF7] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#34452D]">Studio Location</h4>
                  <p className="text-sm text-[#66764D]">Gulberg III, Lahore & Clifton, Karachi</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FFFDF7] p-8 rounded-3xl border border-[#E9E1D1] shadow-lg">
              {contactSent ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-[#66764D] text-[#FFFDF7] rounded-full flex items-center justify-center mx-auto">
                    <Send className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#34452D]">Message Sent Successfully!</h3>
                  <p className="text-sm text-[#66764D]">Our skincare expert will reply to your inbox shortly.</p>
                  <button 
                    onClick={() => setContactSent(false)} 
                    className="px-6 py-2.5 bg-[#34452D] text-[#FFFDF7] rounded-full text-xs font-medium"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setContactSent(true); }} className="space-y-4">
                  <h3 className="font-serif text-xl font-bold text-[#34452D] mb-4">Send Us a Message</h3>
                  
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#34452D] mb-1">Your Name</label>
                    <input 
                      type="text" 
                      required 
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Fatima Noor" 
                      className="w-full bg-[#F7F4E9] border border-[#E9E1D1] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#34452D]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#34452D] mb-1">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="fatima@example.com" 
                      className="w-full bg-[#F7F4E9] border border-[#E9E1D1] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#34452D]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#34452D] mb-1">Message / Skincare Inquiry</label>
                    <textarea 
                      rows={4} 
                      required 
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Ask about your skin type or routine..." 
                      className="w-full bg-[#F7F4E9] border border-[#E9E1D1] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#34452D]"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-4 bg-[#34452D] text-[#FFFDF7] rounded-full font-medium tracking-wider hover:bg-[#66764D] transition shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>SEND MESSAGE</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    );
  }

  if (activePage === 'faqs') {
    return (
      <div className="py-16 bg-[#FFFDF7] min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">Help Center</span>
            <h1 className="font-serif text-4xl text-[#34452D]">Frequently Asked Questions</h1>
            <p className="text-sm text-[#34452D]/80">Find answers regarding our botanical formulas, orders, and shipping.</p>
          </div>

          <div className="space-y-4">
            <div className="bg-[#F7F4E9] p-6 rounded-2xl border border-[#E9E1D1]">
              <h3 className="font-serif font-bold text-lg text-[#34452D] mb-2">Are VERDÉLLE products suitable for sensitive skin?</h3>
              <p className="text-sm text-[#34452D]/80 leading-relaxed">Yes! All our formulas are hypoallergenic, dermatologist-tested, and infused with calming centella asiatica and green tea to soothe reactive skin.</p>
            </div>

            <div className="bg-[#F7F4E9] p-6 rounded-2xl border border-[#E9E1D1]">
              <h3 className="font-serif font-bold text-lg text-[#34452D] mb-2">How does WhatsApp Checkout work?</h3>
              <p className="text-sm text-[#34452D]/80 leading-relaxed">When you click Place Order on WhatsApp, your shopping bag items and delivery details are automatically formatted into a secure message sent directly to our botanical concierge for instant confirmation.</p>
            </div>

            <div className="bg-[#F7F4E9] p-6 rounded-2xl border border-[#E9E1D1]">
              <h3 className="font-serif font-bold text-lg text-[#34452D] mb-2">What is the shipping policy and delivery time?</h3>
              <p className="text-sm text-[#34452D]/80 leading-relaxed">We offer free nationwide shipping on orders over Rs. 5,000. Standard delivery takes 2-4 business days across major cities.</p>
            </div>

            <div className="bg-[#F7F4E9] p-6 rounded-2xl border border-[#E9E1D1]">
              <h3 className="font-serif font-bold text-lg text-[#34452D] mb-2">Are your products cruelty-free and vegan?</h3>
              <p className="text-sm text-[#34452D]/80 leading-relaxed">100% cruelty-free and vegan. We never test on animals and ethically source our botanical extracts.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activePage === 'shipping' || activePage === 'returns' || activePage === 'privacy') {
    return (
      <div className="py-16 bg-[#FFFDF7] min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 bg-[#F7F4E9] p-8 sm:p-12 rounded-3xl border border-[#E9E1D1]">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#66764D]">VERDÉLLE Policies</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#34452D]">
            {activePage === 'shipping' && 'Shipping & Delivery Policy'}
            {activePage === 'returns' && 'Returns & Exchanges Policy'}
            {activePage === 'privacy' && 'Privacy Policy'}
          </h1>
          <div className="space-y-4 text-sm text-[#34452D]/80 leading-relaxed pt-4 border-t border-[#E9E1D1]">
            <p>At VERDÉLLE, we pride ourselves on exceptional quality and pristine customer service. All orders are carefully packed in eco-friendly protective packaging.</p>
            <p>For any policy inquiries or exchange requests, please contact our concierge via WhatsApp or email at concierge@verdelle.skin within 7 days of receiving your package.</p>
            <p>Orders over Rs. 5,000 qualify for free nationwide delivery. Standard processing time is 24 hours.</p>
          </div>
          <button 
            onClick={() => setActivePage('home')}
            className="mt-6 px-6 py-3 bg-[#34452D] text-[#FFFDF7] rounded-full text-xs font-medium"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return null;
};
