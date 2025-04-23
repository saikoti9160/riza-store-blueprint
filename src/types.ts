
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
}

export interface ProductVariant {
  color: string;
  size: string;
  stock: number;
  additionalPrice: number;
  imageUrl?: string;
}
