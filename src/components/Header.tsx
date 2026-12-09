import { Link } from 'react-router-dom';
import type { User } from '../types';

interface Props {
  user: User | null;
  cartCount: number;
  onLogout: () => void;
}

export function Header({ user, cartCount, onLogout }: Props) {
  return (
    <header className="header">
      <Link to="/products" className="brand">
        Demo Shop
      </Link>
      <nav aria-label="Main">
        <Link to="/products">Products</Link>
        <Link to="/cart" data-cy="cart-link">
          Cart (<span data-cy="cart-count">{cartCount}</span>)
        </Link>
        {user ? (
          <>
            <span data-cy="welcome">Hi, {user.name}</span>
            <button data-cy="logout" onClick={onLogout}>
              Log out
            </button>
          </>
        ) : (
          <Link to="/login">Log in</Link>
        )}
      </nav>
    </header>
  );
}
