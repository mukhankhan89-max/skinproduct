export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'Cleansers' | 'Serums' | 'Moisturizers' | 'Sunscreens' | 'Face Masks' | 'Facial Oils';
  price: number; // in PKR
  originalPrice?: number;
  discount?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  images: string[];
  badge?: string;
  description: string;
  ingredients: string[];
  benefits: string[];
  howToUse: string;
  skinType: string[];
  skinConcerns: string[];
  volume: string;
  inStock: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
}

export type ActivePage = 'home' | 'shop' | 'bestsellers' | 'new-arrivals' | 'collections' | 'about' | 'contact' | 'faqs' | 'privacy' | 'shipping' | 'returns';
