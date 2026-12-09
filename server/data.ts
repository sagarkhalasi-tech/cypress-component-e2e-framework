export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

export const USER = { email: 'qa@example.com', password: 'Password123!', name: 'Sagar QA' };

export const products: Product[] = [
  { id: 1, name: 'Wireless Mouse', price: 25.5, category: 'accessories', stock: 40 },
  { id: 2, name: 'Mechanical Keyboard', price: 89.99, category: 'accessories', stock: 15 },
  { id: 3, name: 'USB-C Hub', price: 45, category: 'accessories', stock: 0 },
  { id: 4, name: '27" Monitor', price: 219.0, category: 'displays', stock: 8 },
  { id: 5, name: 'Laptop Stand', price: 32.75, category: 'accessories', stock: 22 },
  { id: 6, name: 'Webcam HD', price: 59.9, category: 'video', stock: 12 },
];
