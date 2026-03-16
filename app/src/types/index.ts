// Product Types
export interface Product {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  images: string[];
  category: ProductCategory;
  createdAt: string;
  updatedAt: string;
}

export type ProductCategory = 
  | 'spices' 
  | 'nuts' 
  | 'ground-spices' 
  | 'herbal' 
  | 'perfume' 
  | 'other';

export interface CategoryInfo {
  id: ProductCategory;
  name: {
    en: string;
    ar: string;
  };
}

// Appreciation Section Types
export interface AppreciationSection {
  title: {
    en: string;
    ar: string;
  };
  message: {
    en: string;
    ar: string;
  };
  images: string[];
}

// Brands Section Types
export interface BrandsSection {
  title: {
    en: string;
    ar: string;
  };
  images: string[];
}

// Contact Info Types
export interface ContactInfo {
  address: {
    en: string;
    ar: string;
  };
  phone: string;
  email: string;
  mapLocation: {
    lat: number;
    lng: number;
    zoom: number;
  };
}

// Language Types
export type Language = 'en' | 'ar';

// Admin Types
export interface AdminCredentials {
  username: string;
  password: string;
}
