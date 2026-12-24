export type Category = 'Todos' | 'Feminino' | 'Masculino' | 'Calçados' | 'Acessórios';
export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'Todos'>;
  price: number;
  originalPrice?: number;
  sizes: string[];
  colorName: string;
  swatchHex: string;
  accentHex: string;
  badge?: string;
  rating: number;
  description: string;
  composition: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  size: string;
  colorName: string;
  swatchHex: string;
  quantity: number;
}

export interface ShippingQuote {
  cep: string;
  cost: number;
  days: number;
  label: string;
}

export interface CouponResult {
  valid: boolean;
  code: string;
  discountAmount: number;
  freeShipping: boolean;
  message: string;
}
