export interface Order {
  id: string;
  customer: string;
  status: 'pending' | 'completed' | 'cancelled' | 'processing';
  total: string;
  date: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  stock: number;
  status: 'active' | 'inactive';
  category?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  totalOrders: number;
  totalSpent: string;
  joinDate: string;
}

export interface AdminStats {
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  revenue: string;
  revenueGrowth?: string;
  ordersToday?: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'super_admin' | 'manager';
  permissions: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}