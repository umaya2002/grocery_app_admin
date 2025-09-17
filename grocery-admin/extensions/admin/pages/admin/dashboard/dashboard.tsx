import React, { useState, useEffect } from 'react';
import { StatCard, DashboardData, Order, Product } from '../../../types/admin';

interface StatsCardProps {
  stat: StatCard;
}

const StatsCard: React.FC<StatsCardProps> = ({ stat }) => {
  return (
    <div className={`stat-card stat-${stat.color}`}>
      <div className="stat-content">
        <h3>{stat.value}</h3>
        <p>{stat.title}</p>
        <span className={`stat-change trend-${stat.trend}`}>
          {stat.change}
        </span>
      </div>
    </div>
  );
};

interface RecentOrdersProps {
  orders: Order[];
}

const RecentOrders: React.FC<RecentOrdersProps> = ({ orders }) => {
  return (
    <div className="widget recent-orders">
      <h3>Recent Orders</h3>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-item">
            <div className="order-info">
              <strong>{order.customerName}</strong>
              <span className="order-id">#{order.id}</span>
            </div>
            <div className="order-details">
              <span className="order-total">${order.total}</span>
              <span className={`order-status status-${order.status}`}>
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchDashboardData = async (): Promise<void> => {
      try {
        // Simulate API call
        setTimeout(() => {
          const data: DashboardData = {
            stats: [
              { title: 'Total Sales', value: '$12,345', change: '+12%', color: 'success', trend: 'up' },
              { title: 'Orders', value: 156, change: '+8%', color: 'primary', trend: 'up' },
              { title: 'Customers', value: 89, change: '+15%', color: 'warning', trend: 'up' },
              { title: 'Products', value: 234, change: '+3%', color: 'info', trend: 'up' },
            ],
            recentOrders: [
              { id: '1001', customerName: 'John Doe', total: 299.99, status: 'processing', createdAt: '2024-01-15' },
              { id: '1002', customerName: 'Jane Smith', total: 149.50, status: 'shipped', createdAt: '2024-01-15' },
            ],
            topProducts: [
              { id: 'p1', name: 'Product A', price: 99.99, sales: 150 },
              { id: 'p2', name: 'Product B', price: 149.99, sales: 120 },
            ]
          };
          setDashboardData(data);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="loading-spinner">Loading dashboard...</div>;
  }

  if (!dashboardData) {
    return <div className="error-message">Failed to load dashboard data</div>;
  }

  return (
    <div className="dashboard-custom">
      <div className="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with your store today.</p>
      </div>
      
      <div className="stats-grid">
        {dashboardData.stats.map((stat, index) => (
          <StatsCard key={index} stat={stat} />
        ))}
      </div>
      
      <div className="dashboard-widgets">
        <RecentOrders orders={dashboardData.recentOrders} />
        
        <div className="widget">
          <h3>Top Products</h3>
          <div className="products-list">
            {dashboardData.topProducts.map((product) => (
              <div key={product.id} className="product-item">
                <span className="product-name">{product.name}</span>
                <span className="product-sales">{product.sales} sold</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;