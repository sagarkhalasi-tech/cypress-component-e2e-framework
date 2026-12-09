import { useState } from 'react';
import type { FormEvent } from 'react';

interface Props {
  onSubmit: (customer: { name: string; address: string }) => void | Promise<void>;
  error?: string;
  submitting?: boolean;
}

export function CheckoutForm({ onSubmit, error, submitting = false }: Props) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<{ name?: string; address?: string }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = 'Name is required';
    if (address.trim().length < 5) next.address = 'Address must be at least 5 characters';
    setErrors(next);
    if (Object.keys(next).length === 0) void onSubmit({ name: name.trim(), address: address.trim() });
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Checkout form" noValidate>
      <h2>Delivery details</h2>
      <div className="field">
        <label htmlFor="name">Full name</label>
        <input id="name" data-cy="name" value={name} onChange={(e) => setName(e.target.value)} />
        {errors.name && (
          <p role="alert" data-cy="name-error" className="error">
            {errors.name}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="address">Address</label>
        <input id="address" data-cy="address" value={address} onChange={(e) => setAddress(e.target.value)} />
        {errors.address && (
          <p role="alert" data-cy="address-error" className="error">
            {errors.address}
          </p>
        )}
      </div>
      {error && (
        <p role="alert" data-cy="order-error" className="error">
          {error}
        </p>
      )}
      <button type="submit" data-cy="place-order" disabled={submitting}>
        {submitting ? 'Placing order...' : 'Place order'}
      </button>
    </form>
  );
}
