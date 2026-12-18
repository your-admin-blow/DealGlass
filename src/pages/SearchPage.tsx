import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { categories } from '../data/categories';
import { isSortKey, searchProducts, sortProducts } from '../lib/search';
import type { SortKey } from '../lib/search';
import SearchBar from '../components/product/SearchBar';
import CategoryFilter from '../components/product/CategoryFilter';
import SortSelect from '../components/product/SortSelect';
import ProductGrid from '../components/product/ProductGrid';
import EmptyState from '../components/ui/EmptyState';

export default function SearchPage() {
  const { products } = useProducts();
  const [params, setParams] = useSearchParams();

  const q = params.get('q') ?? '';
  const rawCategory = params.get('category') ?? '';
  const category = categories.some((c) => c.id === rawCategory) ? rawCategory : '';
  const rawSort = params.get('sort');
  const sort: SortKey = isSortKey(rawSort) ? rawSort : 'relevance';

  const results = useMemo(() => {
    let list = searchProducts(products, q);
    if (category) list = list.filter((p) => p.categoryId === category);
    return sortProducts(list, sort);
  }, [products, q, category, sort]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const hasFilters = Boolean(q || category);

  return (
    <section className="container-x py-10">
      <div className="max-w-2xl">
        <h1 className="section-title">{q ? `Results for “${q}”` : 'All deals'}</h1>
        <p className="mt-1 text-slate-600">
          {results.length} {results.length === 1 ? 'product' : 'products'} found
        </p>
        <div className="mt-5">
          <SearchBar key={q} initialValue={q} />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <CategoryFilter active={category} onChange={(id) => updateParam('category', id)} />
        <SortSelect value={sort} onChange={(v) => updateParam('sort', v === 'relevance' ? '' : v)} />
      </div>

      <div className="mt-8">
        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <EmptyState
            title="No products found"
            text={
              hasFilters
                ? 'Try a different word, or clear the search and category filter.'
                : 'No products have been added yet.'
            }
          >
            {hasFilters && (
              <Link to="/search" className="btn-primary">
                Clear filters
              </Link>
            )}
            <Link to="/" className="btn-ghost">
              Back to home
            </Link>
          </EmptyState>
        )}
      </div>
    </section>
  );
}
