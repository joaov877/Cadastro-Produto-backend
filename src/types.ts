// src/types.ts
export interface Product {
  id: number;
  title: string;
  name: string | null;
  description: string | null;
  email: string | null;
  price: number | null;
  category: string | null;
  stock: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}