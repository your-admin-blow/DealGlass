import type { Product, StoreId, StoreOffer } from '../types/product';
import { discountPercent } from './format';

function availableOffers(product: Product): StoreOffer[] {
  return product.offers.filter((o) => o.inStock && o.price > 0);
}

/** Cheapest in-stock offer, or null if nothing is available. */
export function getBestOffer(product: Product): StoreOffer | null {
  const offers = availableOffers(product);
  if (offers.length === 0) return null;
  return offers.reduce((best, o) => (o.price < best.price ? o : best));
}

/** How much cheaper the best store is than the next one. */
export function getPriceGap(product: Product): { store: StoreId; amount: number } | null {
  const sorted = [...availableOffers(product)].sort((a, b) => a.price - b.price);
  if (sorted.length < 2) return null;
  const amount = sorted[1].price - sorted[0].price;
  return amount > 0 ? { store: sorted[0].store, amount } : null;
}

export function getBestDiscount(product: Product): number {
  const best = getBestOffer(product);
  return best ? discountPercent(best.price, best.mrp) : 0;
}
