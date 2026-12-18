import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';

export default function Footer() {
  return (
    <footer className="mt-20 px-3 pb-6 sm:px-6">
      <div className="glass mx-auto max-w-7xl rounded-3xl p-6 sm:p-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-xl font-extrabold text-slate-900">
              Deal<span className="text-brand-600">Glass</span>
            </p>
            <p className="mt-2 max-w-sm text-sm text-slate-600">
              Compare Amazon and Flipkart prices side by side and pick the best deal in seconds.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">Shop by category</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link to={`/category/${c.id}`} className="hover:text-brand-700">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">Quick links</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-brand-700">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-brand-700">
                  All Deals
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-brand-700">
                  Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-brand-100 pt-6 text-xs leading-relaxed text-slate-500">
          <p>
            <strong className="text-slate-700">Affiliate disclosure:</strong> DealGlass may earn a
            commission when you buy through links on this site, at no extra cost to you. Prices and
            availability can change, so please confirm the final price on the store before buying.
          </p>
          <p className="mt-2">
            Amazon and Flipkart are trademarks of their respective owners. DealGlass is an
            independent site and is not affiliated with or endorsed by them.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} DealGlass. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
