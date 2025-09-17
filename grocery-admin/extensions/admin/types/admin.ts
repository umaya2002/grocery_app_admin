export interface MenuItem {
  path: string;
  label: string;
  icon: string;
  children?: MenuItem[];
}

export interface StatCard {
  title: string;
  value: string | number;
  change: string;
  color: 'success' | 'primary' | 'warning' | 'info' | 'danger';
  trend: 'up' | 'down' | 'neutral';
}

export interface AdminLayoutProps {
  children: React.ReactNode;
}

export interface DashboardData {
  stats: StatCard[];
  recentOrders: Order[];
  topProducts: Product[];
}

export interface Order {
  id: string;
  customerName: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  sales: number;
  image?: string;
}