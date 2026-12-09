import { useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { CheckoutForm } from '../components/CheckoutForm';
import { api } from '../api/client';
import { useShop } from '../state/shop';

export function CheckoutPage() {
  const { token, cart, total, clearCart } = useShop();
  const navigate = useNavigate();
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const placed = useRef(false);

  if (!token) return <Navigate to="/login" replace />;
  if (cart.length === 0 && !placed.current) return <Navigate to="/cart" replace />;

  const handle = async (customer: { name: string; address: string }) => {
    setSubmitting(true);
    setError(undefined);
    try {
      const order = await api.createOrder(
        token,
        cart.map((l) => ({ productId: l.product.id, quantity: l.quantity })),
        customer,
      );
      placed.current = true;
      clearCart();
      navigate(`/confirmation/${order.id}`);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1>Checkout</h1>
      <p data-cy="checkout-total">Order total: ${total.toFixed(2)}</p>
      <CheckoutForm onSubmit={handle} error={error} submitting={submitting} />
    </section>
  );
}
