import type { StoreId } from '../types/product';

export const STORES: Record<StoreId, { name: string; color: string }> = {
  amazon: { name: 'Amazon', color: '#FF9900' },
  flipkart: { name: 'Flipkart', color: '#2874F0' },
};

export const STORE_IDS = Object.keys(STORES) as StoreId[];
