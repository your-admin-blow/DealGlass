import { Trophy } from 'lucide-react';
import type { Product } from '../../types/product';
import { STORES } from '../../lib/stores';
import { discountPercent, formatINR } from '../../lib/format';
import { getBestOffer } from '../../lib/productUtils';
import BuyButton from './BuyButton';

interface Props {
  product: Product;
  compact?: boolean;
}

export default function PriceCompare({ product, compact = false }: Props) {
  const best = getBestOffer(product);

  return (
    <div className="space-y-2">
      {product.offers.map((offer) => {
        const store = STORES[offer.store];
        const isBest = product.offers.length > 1 && best?.store === offer.store;
        const off = discountPercent(offer.price, offer.mrp);

        return (
          <div
            key={offer.store}
            className={`flex items-center justify-between gap-3 rounded-2xl border p-3 ${
              isBest ? 'border-brand-300 bg-brand-50/80' : 'border-white/70 bg-white/60'
            }`}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: store.color }}
                  aria-hidden
                />
                <span className="text-sm font-semibold text-slate-700">{store.name}</span>
                {isBest && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    <Trophy className="h-3 w-3" />
                    Best price
                  </span>
                )}
              </div>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
                <span
                  className={`font-extrabold text-slate-900 ${compact ? 'text-lg' : 'text-2xl'}`}
                >
                  {formatINR(offer.price)}
                </span>
                {offer.mrp && offer.mrp > offer.price && (
                  <span className="text-xs text-slate-400 line-through">{formatINR(offer.mrp)}</span>
                )}
                {off > 0 && (
                  <span className="text-xs font-semibold text-emerald-600">{off}% off</span>
                )}
              </div>
            </div>
            <BuyButton
              offer={offer}
              storeName={store.name}
              productName={product.name}
              compact={compact}
            />
          </div>
        );
      })}
    </div>
  );
}
