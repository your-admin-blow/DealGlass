import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ChevronRight, Star, TrendingDown } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { categories } from '../data/categories';
import { STORES } from '../lib/stores';
import { formatDate, formatINR } from '../lib/format';
import { getBestDiscount, getPriceGap } from '../lib/productUtils';
import GlassCard from '../components/ui/GlassCard';
import EmptyState from '../components/ui/EmptyState';
import PriceCompare from '../components/product/PriceCompare';
import ProductGrid from '../components/product/ProductGrid';

const DEFAULT_TITLE = 'DealGlass | Compare Amazon & Flipkart Deals';

export default function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products } = useProducts();

  const product = useMemo(() => products.find((p) => p.slug === slug), [products, slug]);

  const related = useMemo(
    () =>
      product
        ? products
            .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
            .slice(0, 4)
        : [],
    [products, product],
  );

  useEffect(() => {
    document.title = product ? `${product.name} | DealGlass` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [product]);

  if (!product) {
    return (
      <EmptyState title="Product not found" text="This product may have been removed.">
        <Link to="/search" className="btn-primary">
          Browse all deals
        </Link>
        <Link to="/" className="btn-ghost">
          Back to home
        </Link>
      </EmptyState>
    );
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const gap = getPriceGap(product);
  const bestDiscount = getBestDiscount(product);

  const ratings = product.offers
    .map((o) => o.rating)
    .filter((r): r is number => typeof r === 'number');
  const avgRating = ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : null;

  const lastChecked = product.offers.map((o) => o.lastUpdated).sort();
  const lastCheckedDate = lastChecked.length ? lastChecked[lastChecked.length - 1] : null;

  const specs = Object.entries(product.specs);

  return (
    <article className="container-x py-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <Link to="/" className="hover:text-brand-700">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        {category && (
          <>
            <Link to={`/category/${category.id}`} className="hover:text-brand-700">
              {category.name}
            </Link>
            <ChevronRight className="h-4 w-4" />
          </>
        )}
        <span className="line-clamp-1 font-medium text-slate-700">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <GlassCard strong className="relative overflow-hidden p-3">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full rounded-2xl object-cover"
          />
          {product.isSample && (
            <span className="absolute right-6 top-6 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Sample
            </span>
          )}
        </GlassCard>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            {category?.name ?? 'Product'} · {product.brand}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
            {avgRating !== null && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-700">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {avgRating.toFixed(1)}
                <span className="font-normal text-amber-600/80">avg across stores</span>
              </span>
            )}
            {bestDiscount > 0 && (
              <span className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
                Up to {bestDiscount}% off
              </span>
            )}
          </div>

          <p className="mt-4 text-slate-600">{product.description}</p>

          {gap && (
            <p className="mt-5 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm font-semibold text-emerald-800">
              <TrendingDown className="h-5 w-5 shrink-0" />
              You save {formatINR(gap.amount)} by buying on {STORES[gap.store].name}.
            </p>
          )}

          <h2 className="mb-3 mt-6 text-lg font-bold text-slate-900">Compare prices</h2>
          <PriceCompare product={product} />

          {lastCheckedDate && (
            <p className="mt-3 text-xs text-slate-500">
              Prices last updated {formatDate(lastCheckedDate)}. They can change on the store, so
              please confirm the final price before you buy. DealGlass may earn a commission on
              purchases made through these links.
            </p>
          )}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {product.highlights.length > 0 && (
          <GlassCard className="p-6">
            <h2 className="text-lg font-bold text-slate-900">Highlights</h2>
            <ul className="mt-4 space-y-2.5">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-slate-700">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  {h}
                </li>
              ))}
            </ul>
          </GlassCard>
        )}

        {specs.length > 0 && (
          <GlassCard className="p-6">
            <h2 className="text-lg font-bold text-slate-900">Specifications</h2>
            <dl className="mt-4 divide-y divide-brand-100/70">
              {specs.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-2.5 text-sm">
                  <dt className="font-medium text-slate-500">{label}</dt>
                  <dd className="text-right font-semibold text-slate-800">{value}</dd>
                </div>
              ))}
            </dl>
          </GlassCard>
        )}
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="section-title">More in {category?.name ?? 'this category'}</h2>
          <div className="mt-6">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </article>
  );
}
