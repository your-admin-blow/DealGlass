import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Sparkles, X } from 'lucide-react';
import SearchBar from '../product/SearchBar';
import { categories } from '../../data/categories';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/search', label: 'All Deals', end: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="glass-strong mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-3">
        <Link to="/" onClick={close} className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-500/30">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Deal<span className="text-brand-600">Glass</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:text-brand-700'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden w-full max-w-xs lg:block">
          <SearchBar size="sm" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-xl p-2 text-slate-700 hover:bg-brand-50 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="glass-strong mx-auto mt-2 max-w-7xl space-y-4 rounded-2xl p-4 md:hidden">
          <SearchBar size="sm" />
          <nav className="grid gap-1" aria-label="Mobile">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={close}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-brand-50"
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div>
            <p className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              Categories
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1">
              {categories.map((c) => (
                <Link
                  key={c.id}
                  to={`/category/${c.id}`}
                  onClick={close}
                  className="rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-brand-50"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
