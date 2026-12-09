import { useEffect, useState } from 'react';
import { ProductList } from '../components/ProductList';
import { api } from '../api/client';
import { useShop } from '../state/shop';
import type { Product } from '../types';

export function ProductsPage() {
  const { addToCart } = useShop();
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .products(query)
      .then((list) => {
        if (active) {
          setProducts(list);
          setError(undefined);
        }
      })
      .catch((e: Error) => active && setError(e.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [query]);

  return (
    <section>
      <h1>Products</h1>
      <label htmlFor="search">Search products</label>
      <input id="search" data-cy="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      <ProductList products={products} loading={loading} error={error} onAdd={addToCart} />
    </section>
  );
}
