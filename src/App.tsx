import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import NotFoundPage from './pages/NotFoundPage';

function ComingSoon({ title }: { title: string }) {
  return (
    <section className="container-x py-24 text-center">
      <div className="glass mx-auto max-w-lg rounded-3xl p-10">
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-2 text-slate-600">This page is built in an upcoming batch.</p>
        <Link to="/" className="btn-primary mt-6">
          Back to home
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="category/:categoryId" element={<CategoryPage />} />
        <Route path="product/:slug" element={<ProductDetailsPage />} />
        <Route path="admin" element={<ComingSoon title="Admin dashboard" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
