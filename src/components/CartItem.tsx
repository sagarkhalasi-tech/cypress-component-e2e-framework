import type { CartLine } from '../types';

interface Props {
  line: CartLine;
  onQuantityChange: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function CartItem({ line, onQuantityChange, onRemove }: Props) {
  const { product, quantity } = line;
  return (
    <li className="cart-line" data-cy="cart-item">
      <span data-cy="cart-item-name">{product.name}</span>
      <button
        aria-label={`Decrease ${product.name}`}
        data-cy="decrease"
        onClick={() => onQuantityChange(product.id, quantity - 1)}
      >
        -
      </button>
      <span data-cy="quantity">{quantity}</span>
      <button
        aria-label={`Increase ${product.name}`}
        data-cy="increase"
        disabled={quantity >= product.stock}
        onClick={() => onQuantityChange(product.id, quantity + 1)}
      >
        +
      </button>
      <span data-cy="line-total">${(product.price * quantity).toFixed(2)}</span>
      <button aria-label={`Remove ${product.name}`} data-cy="remove" onClick={() => onRemove(product.id)}>
        Remove
      </button>
    </li>
  );
}
