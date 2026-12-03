import React, { useState, useEffect } from 'react';
import { Product, CartItem, ActivePage } from './types';
import { products } from './data/products';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShopByCategory } from './components/ShopByCategory';
import { Bestsellers } from './components/Bestsellers';
import { NewArrivalBanner } from './components/NewArrivalBanner';
import { CollectionsSection } from './components/CollectionsSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AIChatbot } from './components/AIChatbot';
import { Footer } from './components/Footer';
import { Pages } from './components/Pages';
import { Heart, X, Trash2, ShoppingBag } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Cart state with localStorage persistence
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('verdelle_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist state with localStorage persistence
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('verdelle_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('verdelle_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('verdelle_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  // Cart actions
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist actions
  const handleToggleWishlist = (productId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Category select handler from ShopByCategory
  const handleSelectCategory = (categoryName: string) => {
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#34452D] font-sans selection:bg-[#A7B49A]/30 flex flex-col justify-between">
      <div>
        {/* Top Announcement Bar */}
        <AnnouncementBar />

        {/* Sticky Navbar */}
        <Navbar
          activePage={activePage}
          setActivePage={(page) => { setActivePage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          cart={cart}
          setIsCartOpen={setIsCartOpen}
          wishlist={wishlist}
          setIsWishlistOpen={setIsWishlistOpen}
          products={products}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
        />

        {/* Main Content Router */}
        {activePage === 'home' && (
          <main>
            <Hero
              onShopNow={() => { setActivePage('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              onSelectProduct={(prod) => setSelectedProduct(prod)}
              products={products}
            />
            <ShopByCategory onSelectCategory={handleSelectCategory} />
            <Bestsellers
              products={products}
              onSelectProduct={(prod) => setSelectedProduct(prod)}
              onAddToCart={(prod, e) => { e.stopPropagation(); handleAddToCart(prod, 1); }}
              onToggleWishlist={handleToggleWishlist}
              wishlist={wishlist}
            />
            <NewArrivalBanner
              onShopNow={() => { setActivePage('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              onSelectProduct={(prod) => setSelectedProduct(prod)}
              products={products}
            />
          </main>
        )}

        {activePage === 'collections' && (
          <CollectionsSection
            products={products}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
            onAddToCart={(prod, e) => { e.stopPropagation(); handleAddToCart(prod, 1); }}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />
        )}

        {activePage === 'bestsellers' && (
          <div className="py-12">
            <Bestsellers
              products={products}
              onSelectProduct={(prod) => setSelectedProduct(prod)}
              onAddToCart={(prod, e) => { e.stopPropagation(); handleAddToCart(prod, 1); }}
              onToggleWishlist={handleToggleWishlist}
              wishlist={wishlist}
            />
          </div>
        )}

        {activePage === 'new-arrivals' && (
          <div className="py-12">
            <NewArrivalBanner
              onShopNow={() => { setActivePage('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              onSelectProduct={(prod) => setSelectedProduct(prod)}
              products={products}
            />
          </div>
        )}

        {activePage !== 'home' && activePage !== 'collections' && activePage !== 'bestsellers' && activePage !== 'new-arrivals' && (
          <Pages
            activePage={activePage}
            setActivePage={(page) => { setActivePage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            products={products}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
            onAddToCart={(prod, e) => { e.stopPropagation(); handleAddToCart(prod, 1); }}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />
        )}
      </div>

      {/* Footer */}
      <Footer setActivePage={(page) => { setActivePage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />

      {/* Product Details Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onSelectRelated={(prod) => setSelectedProduct(prod)}
        allProducts={products}
      />

      {/* Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onClearCart={handleClearCart}
      />

      {/* Wishlist Modal */}
      {isWishlistedModalOpen(isWishlistOpen, wishlist, products, setSelectedProduct, setWishlist, setIsWishlistOpen)}

      {/* AI Chatbot Floating Popup */}
      <AIChatbot
        products={products}
        cart={cart}
        onAddToCart={(prod, qty) => handleAddToCart(prod, qty)}
        onUpdateCartQuantity={handleUpdateCartQuantity}
        onRemoveCartItem={handleRemoveCartItem}
        onSelectProduct={(prod) => setSelectedProduct(prod)}
        setActivePage={(page) => { setActivePage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        setIsCartOpen={setIsCartOpen}
        setIsCheckoutOpen={setIsCheckoutOpen}
      />

    </div>
  );
}

// Helper component for Wishlist modal drawer
function isWishlistedModalOpen(
  isOpen: boolean,
  wishlist: string[],
  products: Product[],
  setSelectedProduct: (p: Product | null) => void,
  setWishlist: React.Dispatch<React.SetStateAction<string[]>>,
  setIsOpen: (open: boolean) => void
) {
  if (!isOpen) return null;

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFDF7] shadow-2xl flex flex-col border-l border-[#E9E1D1]">
          <div className="p-6 bg-[#34452D] text-[#FFFDF7] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#C5A66A] fill-current" />
              <h2 className="font-serif text-lg tracking-wide">Your Wishlist ({wishlistedProducts.length})</h2>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-full hover:bg-white/10 transition">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistedProducts.length === 0 ? (
              <div className="text-center py-20 space-y-3">
                <Heart className="w-12 h-12 text-[#66764D] mx-auto opacity-50" />
                <h3 className="font-serif text-xl font-bold text-[#34452D]">Your wishlist is empty</h3>
                <p className="text-xs text-[#66764D]">Click the heart icon on any product to save your favorite botanical formulas.</p>
              </div>
            ) : (
              wishlistedProducts.map(prod => (
                <div key={prod.id} className="flex gap-4 p-4 rounded-2xl bg-[#F7F4E9] border border-[#E9E1D1] items-center">
                  <img src={prod.image} alt={prod.name} className="w-16 h-16 object-cover rounded-xl bg-white" />
                  <div className="flex-1 cursor-pointer" onClick={() => { setSelectedProduct(prod); setIsOpen(false); }}>
                    <h4 className="font-serif font-bold text-sm text-[#34452D]">{prod.name}</h4>
                    <p className="text-xs text-[#66764D]">Rs. {prod.price.toLocaleString()}</p>
                  </div>
                  <button
                    onClick={() => setWishlist(prev => prev.filter(id => id !== prod.id))}
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
