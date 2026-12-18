import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { categories } from '../data/categories';
import { CATEGORY_ICONS } from '../lib/categoryIcons';
import { isSortKey, sortProducts } from '../lib/search';
import type { SortKey } from '../lib/search';
import SortSelect from '../components/product/SortSelect';
import ProductGrid from '../components/product/ProductGrid';
import EmptyState from '../components/ui/EmptyState';

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { products } = useProducts();
  const [params, setParams] = useSearchParams();

  const category = categories.find((c) => c.id === categoryId);
  const rawSort = params.get('sort');
  const sort: SortKey = isSortKey(rawSort) ? rawSort : 'relevance';

  const items = useMemo(
    () =>
      sortProducts(
        products.filter((p) => p.categoryId === categoryId),
        sort,
      ),
    [products, categoryId, sort],
  );

  if (!category) {
    return (
      <EmptyState title="Category not found" text="That category does not exist.">
        <Link to="/" className="btn-primary">
          Back to home
        </Link>
      </EmptyState>
    );
  }

  const Icon = CATEGORY_ICONS[category.icon];

  const onSortChange = (value: SortKey) => {
    const next = new URLSearchParams(params);
    if (value === 'relevance') next.delete('sort');
    else next.set('sort', value);
    setParams(next, { replace: true });
  };

  return (
    <section className="container-x py-10">
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-500/25">
          <Icon className="h-7 w-7" />
        </span>
        <div>
          <h1 className="section-title">{category.name}</h1>
          <p className="text-slate-600">{category.description}</p>
        </div>
      </div>

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Categories">
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/category/${c.id}`}
            aria-current={c.id === category.id ? 'page' : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              c.id === category.id
                ? 'bg-brand-600 text-white shadow-md shadow-brand-500/30'
                : 'glass text-slate-700 hover:text-brand-700'
            }`}
          >
            {c.name}
          </Link>
        ))}
      </nav>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          {items.length} {items.length === 1 ? 'product' : 'products'}
        </p>
        <SortSelect value={sort} onChange={onSortChange} />
      </div>

      <div className="mt-6">
        {items.length > 0 ? (
          <ProductGrid products={items} />
        ) : (
          <EmptyState title="Nothing here yet" text="No products have been added to this category.">
            <Link to="/search" className="btn-primary">
              Browse all deals
            </Link>
          </EmptyState>
        )}
      </div>
    </section>
  );
}
