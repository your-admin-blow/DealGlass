import { Link } from 'react-router-dom';
import EmptyState from '../components/ui/EmptyState';

export default function NotFoundPage() {
  return (
    <EmptyState title="Page not found" text="The page you are looking for does not exist.">
      <Link to="/" className="btn-primary">
        Back to home
      </Link>
      <Link to="/search" className="btn-ghost">
        Browse deals
      </Link>
    </EmptyState>
  );
}
