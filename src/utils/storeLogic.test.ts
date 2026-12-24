import { describe, expect, it } from 'vitest';
import { PRODUCTS } from '../data/products';
import {
  calculateSubtotal,
  estimateShipping,
  evaluateCoupon,
  filterAndSortProducts,
} from './storeLogic';

describe('storeLogic', () => {
  it('filters products by category, size, max price and sorts properly', () => {
    const shoes = filterAndSortProducts(PRODUCTS, {
      category: 'Calçados',
      size: '40',
      maxPrice: 350,
      query: '',
      sort: 'price-asc',
    });
    expect(shoes).toHaveLength(2);
    expect(shoes[0].price).toBeLessThanOrEqual(shoes[1].price);
  });

  it('evaluates valid and invalid coupon codes', () => {
    const moda10 = evaluateCoupon('moda10', 200);
    expect(moda10.valid).toBe(true);
    expect(moda10.discountAmount).toBe(20);

    const lowBemVindo = evaluateCoupon('BEMVINDO15', 200);
    expect(lowBemVindo.valid).toBe(false);

    const validBemVindo = evaluateCoupon('BEMVINDO15', 400);
    expect(validBemVindo.valid).toBe(true);
    expect(validBemVindo.discountAmount).toBe(60);

    const freeShip = evaluateCoupon('FRETEGRATIS', 100);
    expect(freeShip.valid).toBe(true);
    expect(freeShip.freeShipping).toBe(true);
  });

  it('estimates shipping by CEP and grants free shipping above threshold', () => {
    expect(estimateShipping('123', 100, false)).toBeNull();

    const paid = estimateShipping('01310-100', 200, false);
    expect(paid?.cost).toBe(18.9);

    const free = estimateShipping('01310100', 400, false);
    expect(free?.cost).toBe(0);
  });

  it('calculates cart subtotal accurately', () => {
    const subtotal = calculateSubtotal([
      {
        productId: 'p1',
        name: 'Camisa',
        price: 100,
        size: 'M',
        colorName: 'Azul',
        swatchHex: '#000',
        quantity: 2,
      },
    ]);
    expect(subtotal).toBe(200);
  });
});
