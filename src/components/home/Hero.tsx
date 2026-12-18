import { Link } from 'react-router-dom';
import { BadgeCheck, Scale, Zap } from 'lucide-react';
import SearchBar from '../product/SearchBar';
import PriceCompare from '../product/PriceCompare';
import GlassCard from '../ui/GlassCard';
import { useProducts } from '../../context/ProductContext';

const popular = ['Smartphone', 'Laptop', 'Headphones', 'Smartwatch'];

export default function Hero() {
  const { products } = useProducts();
  const preview = products.find((p) => p.featured && p.offers.length >= 2);

  return (
    <section className="container-x grid items-center gap-12 pb-10 pt-12 lg:grid-cols-2 lg:pt-20">
      <div>
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-brand-700">
          <Scale className="h-4 w-4" />
          Amazon vs Flipkart, side by side
        </span>

        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Find the best deal,{' '}
          <span className="bg-gradient-to-r from-brand-500 to-brand-800 bg-clip-text text-transparent">
            clear as glass.
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-lg text-slate-600">
          Stop switching tabs. DealGlass lines up Amazon and Flipkart prices for the products you
          want, so you can see the cheaper option at a glance.
        </p>

        <div className="mt-8 max-w-xl">
          <SearchBar size="lg" />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-500">Popular:</span>
          {popular.map((term) => (
            <Link
              key={term}
              to={`/search?q=${encodeURIComponent(term)}`}
              className="glass rounded-full px-3 py-1 text-sm font-medium text-slate-700 transition hover:text-brand-700"
            >
              {term}
            </Link>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
          <li className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-brand-500" />
            Free to use
          </li>
          <li className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-brand-500" />
            Instant price comparison
          </li>
          <li className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-brand-500" />
            Two stores, one view
          </li>
        </ul>
      </div>

      {preview && (
        <div className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden
            className="absolute -inset-6 -z-10 rounded-full bg-brand-200/50 blur-3xl"
          />
          <div className="animate-float">
            <GlassCard strong className="p-5">
              <div className="flex items-center gap-4">
                <img
                  src={preview.image}
                  alt={preview.name}
                  className="h-20 w-20 rounded-2xl object-cover"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">
                    {preview.brand}
                  </p>
                  <p className="line-clamp-2 font-bold text-slate-900">{preview.name}</p>
                </div>
              </div>
              <div className="mt-4">
                <PriceCompare product={preview} compact />
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </section>
  );
}
