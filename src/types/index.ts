export type ProductCategory =
  | 'Any Colour Roses'
  | 'Red & White Roses'
  | 'Add-Ons'
  | 'Special Occasions';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory | string;
  stem_count?: string;
  image_url: string;
  is_featured: boolean;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface GalleryImage {
  id: string;
  image_url: string;
  caption: string;
  category: 'Bouquets' | 'Lifestyle' | 'Celebrations' | string;
  display_order: number;
  is_visible: boolean;
  created_at?: string;
}

export interface WebsiteSettings {
  id: string;
  business_name: string;
  hero_badge: string;
  hero_heading: string;
  hero_description: string;
  about_heading: string;
  about_description: string;
  contact_number: string;
  contact_intro: string;
  footer_text: string;
  updated_at?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
