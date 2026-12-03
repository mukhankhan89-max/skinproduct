import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X, Leaf, Sparkles } from 'lucide-react';
import { ActivePage, Product, CartItem } from '../types';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  cart: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  wishlist: string[];
  setIsWishlistOpen: (open: boolean) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  cart,
  setIsCartOpen,
  wishlist,
  setIsWishlistOpen,
  products,
  onSelectProduct,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredSearchProducts = searchQuery.trim() === '' 
    ? [] 
    : products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FFFDF7]/90 backdrop-blur-md border-b border-[#E9E1D1]/60 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-[#34452D] p-2 hover:bg-[#F7F4E9] rounded-full transition"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Brand Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActivePage('home')}>
              <div className="w-10 h-10 rounded-full bg-[#34452D] flex items-center justify-center text-[#FFFDF7] shadow-md">
                <Leaf className="w-5 h-5 text-[#A7B49A]" />
              </div>
              <div>
                <span className="font-serif text-2xl md:text-3xl tracking-wider font-bold text-[#34452D]">VERDÉLLE</span>
                <span className="block text-[9px] tracking-[0.25em] text-[#66764D] uppercase font-medium">Nature Meets Science</span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8 font-medium text-sm tracking-wide text-[#34452D]">
              <button 
                onClick={() => setActivePage('home')}
                className={`transition hover:text-[#66764D] py-2 border-b-2 ${activePage === 'home' ? 'border-[#66764D] text-[#66764D]' : 'border-transparent'}`}
              >
                Home
              </button>
              <button 
                onClick={() => setActivePage('shop')}
                className={`transition hover:text-[#66764D] py-2 border-b-2 ${activePage === 'shop' ? 'border-[#66764D] text-[#66764D]' : 'border-transparent'}`}
              >
                Shop
              </button>
              <button 
                onClick={() => setActivePage('bestsellers')}
                className={`transition hover:text-[#66764D] py-2 border-b-2 ${activePage === 'bestsellers' ? 'border-[#66764D] text-[#66764D]' : 'border-transparent'}`}
              >
                Best Sellers
              </button>
              <button 
                onClick={() => setActivePage('new-arrivals')}
                className={`transition hover:text-[#66764D] py-2 border-b-2 ${activePage === 'new-arrivals' ? 'border-[#66764D] text-[#66764D]' : 'border-transparent'}`}
              >
                New Arrivals
              </button>
              <button 
                onClick={() => setActivePage('collections')}
                className={`transition hover:text-[#66764D] py-2 border-b-2 ${activePage === 'collections' ? 'border-[#66764D] text-[#66764D]' : 'border-transparent'}`}
              >
                Collections
              </button>
              <button 
                onClick={() => setActivePage('about')}
                className={`transition hover:text-[#66764D] py-2 border-b-2 ${activePage === 'about' ? 'border-[#66764D] text-[#66764D]' : 'border-transparent'}`}
              >
                About
              </button>
              <button 
                onClick={() => setActivePage('contact')}
                className={`transition hover:text-[#66764D] py-2 border-b-2 ${activePage === 'contact' ? 'border-[#66764D] text-[#66764D]' : 'border-transparent'}`}
              >
                Contact
              </button>
            </nav>

            {/* Action Icons */}
            <div className="flex items-center space-x-3 md:space-x-5 text-[#34452D]">
              <button 
                onClick={() => setSearchOpen(true)}
                className="p-2 hover:bg-[#F7F4E9] rounded-full transition relative"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <button 
                onClick={() => setIsWishlistOpen(true)}
                className="p-2 hover:bg-[#F7F4E9] rounded-full transition relative hidden sm:flex"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#66764D] text-[#FFFDF7] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button 
                onClick={() => alert('Account portal: Signed in as Valued Client')}
                className="p-2 hover:bg-[#F7F4E9] rounded-full transition hidden sm:flex"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </button>

              <button 
                onClick={() => setIsCartOpen(true)}
                className="p-2.5 bg-[#34452D] text-[#FFFDF7] hover:bg-[#66764D] rounded-full transition relative flex items-center justify-center shadow-md"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C5A66A] text-[#34452D] text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow">
                    {totalCartItems}
                  </span>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFDF7] border-b border-[#E9E1D1] px-6 py-6 space-y-4 animate-fadeIn shadow-xl">
            <button 
              onClick={() => { setActivePage('home'); setMobileMenuOpen(false); }}
              className="block w-full text-left font-serif text-lg text-[#34452D] hover:text-[#66764D] py-1 border-b border-[#F7F4E9]"
            >
              Home
            </button>
            <button 
              onClick={() => { setActivePage('shop'); setMobileMenuOpen(false); }}
              className="block w-full text-left font-serif text-lg text-[#34452D] hover:text-[#66764D] py-1 border-b border-[#F7F4E9]"
            >
              Shop All Products
            </button>
            <button 
              onClick={() => { setActivePage('bestsellers'); setMobileMenuOpen(false); }}
              className="block w-full text-left font-serif text-lg text-[#34452D] hover:text-[#66764D] py-1 border-b border-[#F7F4E9]"
            >
              Best Sellers
            </button>
            <button 
              onClick={() => { setActivePage('new-arrivals'); setMobileMenuOpen(false); }}
              className="block w-full text-left font-serif text-lg text-[#34452D] hover:text-[#66764D] py-1 border-b border-[#F7F4E9]"
            >
              New Arrivals
            </button>
            <button 
              onClick={() => { setActivePage('collections'); setMobileMenuOpen(false); }}
              className="block w-full text-left font-serif text-lg text-[#34452D] hover:text-[#66764D] py-1 border-b border-[#F7F4E9]"
            >
              Collections
            </button>
            <button 
              onClick={() => { setActivePage('about'); setMobileMenuOpen(false); }}
              className="block w-full text-left font-serif text-lg text-[#34452D] hover:text-[#66764D] py-1 border-b border-[#F7F4E9]"
            >
              About VERDÉLLE
            </button>
            <button 
              onClick={() => { setActivePage('contact'); setMobileMenuOpen(false); }}
              className="block w-full text-left font-serif text-lg text-[#34452D] hover:text-[#66764D] py-1 border-b border-[#F7F4E9]"
            >
              Contact Us
            </button>
            <div className="pt-2 flex gap-4 text-sm text-[#66764D]">
              <button onClick={() => { setIsWishlistOpen(true); setMobileMenuOpen(false); }} className="flex items-center gap-1.5 font-medium">
                <Heart className="w-4 h-4" /> Wishlist ({wishlist.length})
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-fadeIn">
          <div className="bg-[#FFFDF7] w-full max-w-2xl rounded-2xl shadow-2xl border border-[#E9E1D1] p-6 relative">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E9E1D1]">
              <div className="flex items-center gap-2 text-[#34452D]">
                <Search className="w-5 h-5 text-[#66764D]" />
                <input
                  type="text"
                  placeholder="Search cleansers, serums, moisturizers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent text-lg outline-none font-serif text-[#34452D] placeholder-[#A7B49A]"
                />
              </div>
              <button 
                onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                className="text-[#34452D] hover:text-[#66764D] p-1 rounded-full hover:bg-[#F7F4E9]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Search Results */}
            <div className="max-h-96 overflow-y-auto space-y-3">
              {searchQuery.trim() !== '' && filteredSearchProducts.length === 0 && (
                <p className="text-center py-8 text-[#66764D] font-serif">No botanical skincare products found matching &ldquo;{searchQuery}&rdquo;</p>
              )}
              {searchQuery.trim() === '' && (
                <div className="text-center py-6 text-[#66764D]/70 text-sm font-sans">
                  Type to explore our botanical formulas & serums...
                </div>
              )}
              {filteredSearchProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="flex items-center gap-4 p-3 hover:bg-[#F7F4E9] rounded-xl cursor-pointer transition border border-transparent hover:border-[#E9E1D1]"
                >
                  <img src={product.image} alt={product.name} className="w-14 h-14 object-cover rounded-lg bg-[#E9E1D1]" />
                  <div className="flex-1">
                    <h4 className="font-serif font-bold text-[#34452D]">{product.name}</h4>
                    <p className="text-xs text-[#66764D]">{product.subtitle}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-serif font-bold text-[#34452D]">Rs. {product.price.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
