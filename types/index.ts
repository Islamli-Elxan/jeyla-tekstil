export type Currency = "AZN" | "USD" | "EUR";

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  order: number;
}

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
}

export interface ProductSize {
  id: string;
  label: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  categorySlug: string;
  price: number;
  oldPrice?: number;
  currency: Currency;
  stock: number;
  sku: string;
  images: ProductImage[];
  colors: ProductColor[];
  sizes: ProductSize[];
  material: string;
  dimensions: string;
  care: string;
  shipping: string;
  isFeatured: boolean;
  isNew?: boolean;
  isActive: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  imageUrl: string;
  order: number;
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  currency: Currency;
  quantity: number;
  color?: ProductColor;
  size?: ProductSize;
}

export type SortOption =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "best-selling";

export interface ProductFilters {
  priceMin?: number;
  priceMax?: number;
  colors?: string[];
  materials?: string[];
  sizes?: string[];
}
