import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'node:crypto';
import { products, USER } from './data';

interface OrderItem {
  productId: number;
  quantity: number;
}
interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  customer: { name: string; address: string };
  createdAt: string;
}

export function createApp() {
  const app = express();
  const tokens = new Set<string>();
  let orders: Order[] = [];

  app.use(express.json());

  function auth(req: Request, res: Response, next: NextFunction) {
    const header = req.header('authorization') ?? '';
    const token = header.replace('Bearer ', '');
    if (!tokens.has(token)) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    next();
  }

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/login', (req, res) => {
    const { email, password } = req.body ?? {};
    if (email === USER.email && password === USER.password) {
      const token = randomUUID();
      tokens.add(token);
      res.json({ token, user: { email: USER.email, name: USER.name } });
      return;
    }
    res.status(401).json({ error: 'Invalid email or password' });
  });

  app.get('/api/products', (req, res) => {
    const q = String(req.query.q ?? '').toLowerCase();
    const category = String(req.query.category ?? '');
    const list = products.filter(
      (p) => p.name.toLowerCase().includes(q) && (!category || p.category === category),
    );
    res.json(list);
  });

  app.get('/api/products/:id', (req, res) => {
    const product = products.find((p) => p.id === Number(req.params.id));
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json(product);
  });

  app.post('/api/orders', auth, (req, res) => {
    const { items, customer } = req.body ?? {};
    if (!Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: 'Cart is empty' });
      return;
    }
    if (!customer?.name || !customer?.address) {
      res.status(400).json({ error: 'Customer name and address are required' });
      return;
    }
    let total = 0;
    for (const item of items as OrderItem[]) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        res.status(400).json({ error: `Unknown product ${item.productId}` });
        return;
      }
      if (product.stock < item.quantity) {
        res.status(409).json({ error: `${product.name} is out of stock` });
        return;
      }
      total += product.price * item.quantity;
    }
    const order: Order = {
      id: `ORD-${1000 + orders.length + 1}`,
      items,
      total: Math.round(total * 100) / 100,
      customer: { name: customer.name, address: customer.address },
      createdAt: new Date().toISOString(),
    };
    orders.push(order);
    res.status(201).json(order);
  });

  app.get('/api/orders', auth, (_req, res) => {
    res.json(orders);
  });

  app.post('/api/reset', (_req, res) => {
    orders = [];
    tokens.clear();
    res.json({ status: 'reset' });
  });

  return app;
}
