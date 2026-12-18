import { Link } from 'react-router-dom';
import { Gamepad2, Headphones, Laptop, Smartphone, Tv, Watch } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CategoryIconKey } from '../../types/product';
import { categories } from '../../data/categories';
import { useProducts } from '../../context/ProductContext';

const ICONS: Record<CategoryIconKey, LucideIcon> = {
  smartphone: Smartphone,
  laptop: Laptop,
  headphones: Headphones,
  watch: Watch,
  tv: Tv,
  gamepad: Gamepad2,
};

export default function CategoryGrid() {
  const { products } = useProducts();

  return (
    <section id="categories" className="container-x py-12">
      <div className="mb-6">
        <h2 className="section-title">Shop by category</h2>
        <p className="mt-1 text-slate-600">Jump straight to what you are looking for.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((c) => {
          const Icon = ICONS[c.icon];
          const count = products.filter((p) => p.categoryId === c.id).length;
          return (
            <Link
              key={c.id}
              to={`/category/${c.id}`}
              className="glass group rounded-3xl p-5 text-center transition duration-300 hover:-translate-y-1 hover:shadow-glass-lg"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-500/25 transition group-hover:scale-110">
                <Icon className="h-7 w-7" />
              </span>
              <p className="mt-3 font-bold text-slate-900">{c.name}</p>
              <p className="mt-0.5 text-xs text-slate-500">
                {count} {count === 1 ? 'deal' : 'deals'}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
