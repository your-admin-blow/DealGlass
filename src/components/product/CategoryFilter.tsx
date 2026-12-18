import { categories } from '../../data/categories';

interface Props {
  /** Selected category id, or empty string for all. */
  active: string;
  onChange: (categoryId: string) => void;
}

export default function CategoryFilter({ active, onChange }: Props) {
  const items = [{ id: '', name: 'All' }, ...categories.map((c) => ({ id: c.id, name: c.name }))];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <button
            key={item.id || 'all'}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={isActive}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              isActive
                ? 'bg-brand-600 text-white shadow-md shadow-brand-500/30'
                : 'glass text-slate-700 hover:text-brand-700'
            }`}
          >
            {item.name}
          </button>
        );
      })}
    </div>
  );
}
