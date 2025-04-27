
export type ProductCategory = 'clothing' | 'accessories' | 'electronics' | 'home' | 'beauty';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  basePrice: number;
  thumbnailUrl: string;
  featured: boolean;
  createdAt: string;
  variants: ProductVariant[];
  price: number;
  imageUrl: string; // Changed from optional to required
  color?: string;
  size?: string;
  stockQuantity?: number;
}

export interface ProductBasicInfo {
  name: string;
  description: string;
  category: ProductCategory;
  basePrice: number;
  thumbnailImage: File | null;
  thumbnailUrl: string;
  featured: boolean;
}

export interface ProductVariant {
  color: string;
  size: string;
  stock: number;
  additionalPrice: number;
  imageUrl?: string;
  imageFile?: File | null;
}
