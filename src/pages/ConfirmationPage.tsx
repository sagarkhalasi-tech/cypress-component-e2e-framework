import { Link, useParams } from 'react-router-dom';

export function ConfirmationPage() {
  const { orderId } = useParams();
  return (
    <section>
      <h1>Thank you!</h1>
      <p data-cy="order-id">Order {orderId} placed</p>
      <Link to="/products">Continue shopping</Link>
    </section>
  );
}
