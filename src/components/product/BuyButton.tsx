import { ShoppingCart } from 'lucide-react';
import type { StoreOffer } from '../../types/product';
import { getBuyUrl } from '../../lib/affiliate';

interface Props {
  offer: StoreOffer;
  storeName: string;
  productName?: string;
  compact?: boolean;
}

export default function BuyButton({ offer, storeName, productName, compact = false }: Props) {
  const size = compact ? 'px-3 py-2 text-xs' : '';
  const url = getBuyUrl(offer);

  if (!offer.inStock) {
    return <span className={`btn-disabled ${size}`}>Out of stock</span>;
  }

  if (!url) {
    return (
      <span className={`btn-disabled ${size}`} title="Affiliate link has not been added yet">
        Link pending
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      aria-label={`Buy ${productName ?? 'this product'} on ${storeName}`}
      className={`btn-primary ${size}`}
    >
      <ShoppingCart className="h-4 w-4" />
      Buy Now
    </a>
  );
}
