import { useNavigate } from 'react-router-dom';
import { CartItem } from '../components/CartItem';
import { CartSummary } from '../components/CartSummary';
import { useShop } from '../state/shop';

export function CartPage() {
  const { cart, total, count, changeQuantity, removeFromCart } = useShop();
  const navigate = useNavigate();

  return (
    <section>
      <h1>Your cart</h1>
      {cart.length === 0 ? (
        <p data-cy="cart-empty">Your cart is empty</p>
      ) : (
        <ul>
          {cart.map((line) => (
            <CartItem
              key={line.product.id}
              line={line}
              onQuantityChange={changeQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </ul>
      )}
      <CartSummary total={total} count={count} onCheckout={() => navigate('/checkout')} />
    </section>
  );
}
