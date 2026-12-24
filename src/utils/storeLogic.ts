import type {
  CartItem,
  Category,
  CouponResult,
  Product,
  ShippingQuote,
  SortOption,
} from '../types/store';

export const FREE_SHIPPING_THRESHOLD = 350;

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    category: Category;
    size: string;
    maxPrice: number;
    query: string;
    sort: SortOption;
  }
): Product[] {
  const q = options.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (options.category !== 'Todos' && product.category !== options.category) return false;
    if (options.size !== 'Todos' && !product.sizes.includes(options.size)) return false;
    if (product.price > options.maxPrice) return false;
    if (q) {
      const hay = `${product.name} ${product.category} ${product.colorName} ${product.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (options.sort === 'price-asc') {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (options.sort === 'price-desc') {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  return filtered;
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function evaluateCoupon(rawCode: string, subtotal: number): CouponResult {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return { valid: false, code: '', discountAmount: 0, freeShipping: false, message: '' };
  }

  if (code === 'MODA10') {
    return {
      valid: true,
      code,
      discountAmount: Number((subtotal * 0.1).toFixed(2)),
      freeShipping: false,
      message: 'Cupom MODA10 aplicado: 10% de desconto!',
    };
  }

  if (code === 'BEMVINDO15') {
    if (subtotal < 300) {
      return {
        valid: false,
        code,
        discountAmount: 0,
        freeShipping: false,
        message: 'BEMVINDO15 é válido para compras a partir de R$ 300,00.',
      };
    }
    return {
      valid: true,
      code,
      discountAmount: Number((subtotal * 0.15).toFixed(2)),
      freeShipping: false,
      message: 'Cupom BEMVINDO15 aplicado: 15% de desconto!',
    };
  }

  if (code === 'FRETEGRATIS') {
    return {
      valid: true,
      code,
      discountAmount: 0,
      freeShipping: true,
      message: 'Cupom FRETEGRATIS aplicado: entrega sem custo!',
    };
  }

  return {
    valid: false,
    code,
    discountAmount: 0,
    freeShipping: false,
    message: 'Cupom inválido. Tente MODA10, BEMVINDO15 ou FRETEGRATIS.',
  };
}

export function estimateShipping(rawCep: string, subtotal: number, freeByCoupon: boolean): ShippingQuote | null {
  const digits = rawCep.replace(/\D/g, '');
  if (digits.length !== 8) return null;

  const formatted = `${digits.slice(0, 5)}-${digits.slice(5)}`;
  const firstDigit = Number(digits[0]);

  if (freeByCoupon || subtotal >= FREE_SHIPPING_THRESHOLD) {
    const days = firstDigit <= 3 ? 3 : 6;
    return {
      cep: formatted,
      cost: 0,
      days,
      label: `Frete grátis · Entrega em até ${days} dias úteis`,
    };
  }

  const cost = firstDigit <= 3 ? 18.9 : firstDigit <= 6 ? 26.9 : 34.9;
  const days = firstDigit <= 3 ? 3 : firstDigit <= 6 ? 5 : 8;

  return {
    cep: formatted,
    cost,
    days,
    label: `Entrega padrão · ${formatBRL(cost)} em até ${days} dias úteis`,
  };
}
