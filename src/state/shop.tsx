import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartLine, Product, User } from '../types';

interface ShopState {
  user: User | null;
  token: string | null;
  cart: CartLine[];
  total: number;
  count: number;
  signIn: (user: User, token: string) => void;
  signOut: () => void;
  addToCart: (product: Product) => void;
  changeQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
}

const ShopContext = createContext<ShopState | null>(null);

const stored = <T,>(key: string): T | null => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as T | null;
  } catch {
    return null;
  }
};

export function ShopProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => stored<User>('user'));
  const [token, setToken] = useState<string | null>(() => stored<string>('token'));
  const [cart, setCart] = useState<CartLine[]>(() => stored<CartLine[]>('cart') ?? []);

  const saveCart = useCallback((next: CartLine[]) => {
    setCart(next);
    localStorage.setItem('cart', JSON.stringify(next));
  }, []);

  const value = useMemo<ShopState>(
    () => ({
      user,
      token,
      cart,
      total: Math.round(cart.reduce((sum, l) => sum + l.product.price * l.quantity, 0) * 100) / 100,
      count: cart.reduce((sum, l) => sum + l.quantity, 0),
      signIn: (u, t) => {
        setUser(u);
        setToken(t);
        localStorage.setItem('user', JSON.stringify(u));
        localStorage.setItem('token', JSON.stringify(t));
      },
      signOut: () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      },
      addToCart: (product) => {
        const existing = cart.find((l) => l.product.id === product.id);
        saveCart(
          existing
            ? cart.map((l) => (l.product.id === product.id ? { ...l, quantity: l.quantity + 1 } : l))
            : [...cart, { product, quantity: 1 }],
        );
      },
      changeQuantity: (id, quantity) =>
        saveCart(
          quantity <= 0
            ? cart.filter((l) => l.product.id !== id)
            : cart.map((l) => (l.product.id === id ? { ...l, quantity } : l)),
        ),
      removeFromCart: (id) => saveCart(cart.filter((l) => l.product.id !== id)),
      clearCart: () => saveCart([]),
    }),
    [user, token, cart, saveCart],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopState {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
