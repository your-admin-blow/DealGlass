export type StoreId = 'amazon' | 'flipkart';

/** 'manual' = typed in by you; 'api' = filled by an official API (Batch 4). */
export type OfferSource = 'manual' | 'api';

export type CategoryIconKey =
  | 'smartphone'
  | 'laptop'
  | 'headphones'
  | 'watch'
  | 'tv'
  | 'gamepad';

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: CategoryIconKey;
}

export interface StoreOffer {
  store: StoreId;
  price: number;
  mrp?: number;
  rating?: number;
  inStock: boolean;
  /** Your EarnKaro link. Empty string = not added yet. */
  affiliateUrl: string;
  lastUpdated: string;
  source: OfferSource;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categoryId: string;
  image: string;
  description: string;
  highlights: string[];
  specs: Record<string, string>;
  offers: StoreOffer[];
  featured: boolean;
  /** True for demo data only. */
  isSample?: boolean;
  createdAt: string;
}
