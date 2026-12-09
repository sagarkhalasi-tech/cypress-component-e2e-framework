import type { Product, User } from '../types';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error ?? `Request failed (${res.status})`);
  return body as T;
}

export const api = {
  login: (email: string, password: string) =>
    request<{ token: string; user: User }>('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }),
  products: (q = '') => request<Product[]>(`/api/products?q=${encodeURIComponent(q)}`),
  createOrder: (
    token: string,
    items: { productId: number; quantity: number }[],
    customer: { name: string; address: string },
  ) =>
    request<{ id: string; total: number }>('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ items, customer }),
    }),
};
