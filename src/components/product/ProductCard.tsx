import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types/product';
import { categories } from '../../data/categories';
import { STORES } from '../../lib/stores';
import { formatINR } from '../../lib/format';
import { getBestDiscount, getPriceGap } from '../../lib/productUtils';
import PriceCompare from './PriceCompare';

export default function ProductCard({ product }: { product: Product }) {
  const category = categories.find((c) => c.id === product.categoryId);
  const gap = getPriceGap(product);
  const bestDiscount = getBestDiscount(product);

  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-glass-lg">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-white/50"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {bestDiscount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-bold text-white shadow">
            Up to {bestDiscount}% off
          </span>
        )}
        {product.isSample && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">
            Sample
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">
            {category?.name ?? 'Product'} · {product.brand}
          </p>
          <Link to={`/product/${product.slug}`}>
            <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-slate-900 hover:text-brand-700">
              {product.name}
            </h3>
          </Link>
        </div>

        {gap && (
          <p className="text-xs font-medium text-emerald-700">
            Cheaper on {STORES[gap.store].name} by {formatINR(gap.amount)}
          </p>
        )}

        <PriceCompare product={product} compact />

        <Link to={`/product/${product.slug}`} className="btn-ghost mt-auto">
          View details
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
