import type { StoreOffer } from '../types/product';

/** Accepts only well-formed https links (EarnKaro links are https). */
export function isValidAffiliateUrl(url?: string): boolean {
  if (!url) return false;
  try {
    return new URL(url.trim()).protocol === 'https:';
  } catch {
    return false;
  }
}

/** Returns the link to redirect to, or null if none has been added. */
export function getBuyUrl(offer: StoreOffer): string | null {
  return isValidAffiliateUrl(offer.affiliateUrl) ? offer.affiliateUrl.trim() : null;
}
