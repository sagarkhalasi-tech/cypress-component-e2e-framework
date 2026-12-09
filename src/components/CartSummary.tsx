interface Props {
  total: number;
  count: number;
  onCheckout: () => void;
}

export function CartSummary({ total, count, onCheckout }: Props) {
  return (
    <section aria-label="Cart summary" className="summary">
      <p data-cy="item-count">
        {count} {count === 1 ? 'item' : 'items'}
      </p>
      <p data-cy="cart-total">Total: ${total.toFixed(2)}</p>
      <button data-cy="checkout" disabled={count === 0} onClick={onCheckout}>
        Checkout
      </button>
    </section>
  );
}
