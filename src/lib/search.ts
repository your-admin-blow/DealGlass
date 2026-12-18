import type { Product } from '../types/product';
import { categories } from '../data/categories';
import { getBestDiscount, getBestOffer } from './productUtils';

export type SortKey = 'relevance' | 'price-asc' | 'price-desc' | 'discount' | 'name';

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'discount', label: 'Biggest discount' },
  { value: 'name', label: 'Name (A to Z)' },
];

export function isSortKey(value: string | null): value is SortKey {
  return SORT_OPTIONS.some((o) => o.value === value);
}

function searchableText(product: Product): string {
  const category = categories.find((c) => c.id === product.categoryId);
  return [
    product.name,
    product.brand,
    category?.name ?? '',
    product.description,
    ...product.highlights,
  ]
    .join(' ')
    .toLowerCase();
}

/**
 * Every word in the query must appear somewhere in the product.
 * Name and brand matches rank higher. An empty query returns everything.
 */
export function searchProducts(products: Product[], query: string): Product[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return products;

  const scored = products.flatMap((product) => {
    const text = searchableText(product);
    if (!tokens.every((t) => text.includes(t))) return [];

    const name = product.name.toLowerCase();
    const brand = product.brand.toLowerCase();
    const score = tokens.reduce(
      (sum, t) => sum + 1 + (name.includes(t) ? 3 : 0) + (brand.includes(t) ? 2 : 0),
      0,
    );
    return [{ product, score }];
  });

  return scored.sort((a, b) => b.score - a.score).map((s) => s.product);
}

export function sortProducts(products: Product[], sort: SortKey): Product[] {
  if (sort === 'relevance') return products;

  const list = [...products];
  const bestPrice = (p: Product): number | null => getBestOffer(p)?.price ?? null;

  switch (sort) {
    case 'price-asc':
    case 'price-desc': {
      const dir = sort === 'price-asc' ? 1 : -1;
      return list.sort((a, b) => {
        const pa = bestPrice(a);
        const pb = bestPrice(b);
        if (pa === null && pb === null) return 0;
        if (pa === null) return 1; // unavailable products always go last
        if (pb === null) return -1;
        return (pa - pb) * dir;
      });
    }
    case 'discount':
      return list.sort((a, b) => getBestDiscount(b) - getBestDiscount(a));
    default:
      return list.sort((a, b) => a.name.localeCompare(b.name));
  }
}
