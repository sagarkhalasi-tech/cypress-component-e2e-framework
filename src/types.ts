export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface User {
  email: string;
  name: string;
}
