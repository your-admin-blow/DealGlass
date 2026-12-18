import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../product/ProductCard';
import { useProducts } from '../../context/ProductContext';

export default function FeaturedDeals() {
  const { products } = useProducts();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const hasSample = featured.some((p) => p.isSample);

  return (
    <section className="container-x py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="section-title">Featured deals</h2>
          <p className="mt-1 text-slate-600">Hand-picked products with prices compared.</p>
        </div>
        <Link to="/search" className="btn-ghost">
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {hasSample && (
        <p className="glass mb-6 rounded-2xl px-4 py-3 text-sm text-slate-600">
          <strong className="text-slate-800">Demo data:</strong> products and prices below are
          illustrative samples until real products are added from the admin dashboard.
        </p>
      )}

      {featured.length === 0 ? (
        <div className="glass rounded-3xl p-10 text-center text-slate-600">
          No featured products yet.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
