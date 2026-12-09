import type { Product } from '../types';
import { ProductCard } from './ProductCard';

interface Props {
  products: Product[];
  loading?: boolean;
  error?: string;
  onAdd: (product: Product) => void;
}

export function ProductList({ products, loading, error, onAdd }: Props) {
  if (loading) return <p data-cy="loading">Loading products...</p>;
  if (error)
    return (
      <p role="alert" data-cy="products-error" className="error">
        {error}
      </p>
    );
  if (products.length === 0) return <p data-cy="empty">No products found</p>;
  return (
    <ul className="grid" data-cy="product-list">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </ul>
  );
}
