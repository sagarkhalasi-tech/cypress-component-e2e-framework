import type { Product } from '../types';

interface Props {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: Props) {
  const soldOut = product.stock === 0;
  return (
    <li className="card" data-cy="product-card">
      <h3 data-cy="product-name">{product.name}</h3>
      <p data-cy="product-price">${product.price.toFixed(2)}</p>
      {soldOut ? (
        <span className="badge" data-cy="sold-out">
          Sold out
        </span>
      ) : (
        <span className="stock">{product.stock} in stock</span>
      )}
      <button
        data-cy="add-to-cart"
        disabled={soldOut}
        onClick={() => onAdd(product)}
        aria-label={`Add to cart: ${product.name}`}
      >
        Add to cart
      </button>
    </li>
  );
}
