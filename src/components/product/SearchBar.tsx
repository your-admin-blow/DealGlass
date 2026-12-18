import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

interface Props {
  size?: 'sm' | 'lg';
  initialValue?: string;
  placeholder?: string;
}

export default function SearchBar({
  size = 'lg',
  initialValue = '',
  placeholder = 'Search phones, laptops, headphones…',
}: Props) {
  const [query, setQuery] = useState(initialValue);
  const navigate = useNavigate();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  const isLarge = size === 'lg';

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className={`glass-strong flex w-full items-center gap-2 ${
        isLarge ? 'rounded-2xl p-2 pl-5' : 'rounded-xl p-1 pl-3'
      }`}
    >
      <Search className={`shrink-0 text-brand-500 ${isLarge ? 'h-5 w-5' : 'h-4 w-4'}`} />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className={`min-w-0 flex-1 bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none ${
          isLarge ? 'py-2 text-base' : 'py-1.5 text-sm'
        }`}
      />
      <button
        type="submit"
        className={`btn-primary ${isLarge ? 'px-6' : 'px-3 py-1.5 text-xs'}`}
      >
        Search
      </button>
    </form>
  );
}
