// File: themes/src/components/admin/AdminDashboard.tsx
import React from 'react';
import './AdminDashboard.scss';

interface Order {
  id: string;
  customer: string;
  status: 'pending' | 'completed' | 'cancelled';
  total: string;
  date: string;
}

interface StatCardProps {
  title: string;
  value: string | number;
}

interface AdminStats {
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  revenue: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value }) => (
  <div className="stat-card">
    <h3>{title}</h3>
    <p className="stat-number">{value}</p>
  </div>
);

const AdminDashboard: React.FC = () => {
  // Mock data - replace with actual API calls
  const stats: AdminStats = {
    totalOrders: 150,
    totalProducts: 89,
    totalCustomers: 234,
    revenue: '$12,450'
  };

  const recentOrders: Order[] = [
    {
      id: '#001',
      customer: 'John Doe',
      status: 'pending',
      total: '$125.00',
      date: '2024-01-15'
    },
    {
      id: '#002',
      customer: 'Jane Smith',
      status: 'completed',
      total: '$89.99',
      date: '2024-01-14'
    }
  ];

  const getStatusBadgeClass = (status: Order['status']): string => {
    return `status-badge status-${status}`;
  };

  return (
    <div className="custom-admin-dashboard">
      <header className="admin-header">
        <div className="admin-header-content">
          <h1>Custom Admin Panel</h1>
          <div className="admin-user-info">
            <span>Welcome, Admin</span>
          </div>
        </div>
      </header>

      <div className="admin-layout">
        <aside className="admin-sidebar">
          <nav className="admin-nav">
            <ul>
              <li><a href="/admin/dashboard">Dashboard</a></li>
              <li><a href="/admin/products">Products</a></li>
              <li><a href="/admin/orders">Orders</a></li>
              <li><a href="/admin/customers">Customers</a></li>
              <li><a href="/admin/settings">Settings</a></li>
            </ul>
          </nav>
        </aside>

        <main className="admin-main-content">
          <div className="admin-content-header">
            <h2>Dashboard Overview</h2>
          </div>
          
          <div className="admin-stats-grid">
            <StatCard title="Total Orders" value={stats.totalOrders} />
            <StatCard title="Total Products" value={stats.totalProducts} />
            <StatCard title="Total Customers" value={stats.totalCustomers} />
            <StatCard title="Revenue" value={stats.revenue} />
          </div>

          <div className="admin-recent-section">
            <h3>Recent Orders</h3>
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Status</th>
                    <th>Total</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.customer}</td>
                      <td>
                        <span className={getStatusBadgeClass(order.status)}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </td>
                      <td>{order.total}</td>
                      <td>{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;