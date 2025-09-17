import React from 'react';
// import { Link, useLocation } from 'react-router-dom';
import { MenuItem } from '../types/admin';

const menuItems: MenuItem[] = [
  { path: '/admin', label: 'Dashboard', icon: '📊' },
  { path: '/admin/products', label: 'Products', icon: '📦' },
  { path: '/admin/orders', label: 'Orders', icon: '🛒' },
  { path: '/admin/customers', label: 'Customers', icon: '👥' },
  { 
    path: '/admin/reports', 
    label: 'Reports', 
    icon: '📈',
    children: [
      { path: '/admin/reports/sales', label: 'Sales Reports', icon: '💰' },
      { path: '/admin/reports/inventory', label: 'Inventory', icon: '📋' },
      { path: '/admin/reports/custom', label: 'Custom Reports', icon: '⚡' }
    ]
  },
  { path: '/admin/settings', label: 'Settings', icon: '⚙️' },
];

interface SidebarItemProps {
  item: MenuItem;
  isActive: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ item, isActive }) => {
  const [expanded, setExpanded] = React.useState<boolean>(false);

  if (item.children) {
    return (
      <li className="menu-item-with-children">
        <button 
          className={`menu-item ${isActive ? 'active' : ''}`}
          onClick={() => setExpanded(!expanded)}
        >
          <span className="menu-icon">{item.icon}</span>
          <span className="menu-label">{item.label}</span>
          <span className={`expand-arrow ${expanded ? 'expanded' : ''}`}>▼</span>
        </button>
        {expanded && (
          <ul className="submenu">
            {item.children.map((child) => (
              <SidebarItem 
                key={child.path} 
                item={child} 
                isActive={location.pathname === child.path}
              />
            ))}
          </ul>
        )}
      </li>
    );
  }

  return (
    <li>
      <a 
        href={item.path} 
        className={`menu-item ${isActive ? 'active' : ''}`}
      >
        <span className="menu-icon">{item.icon}</span>
        <span className="menu-label">{item.label}</span>
      </a>
    </li>
  );
};

export const AdminSidebar: React.FC = () => {
  // const location = useLocation();

  const location = window.location; // Fallback for non-react-router environments

  return (
    <div className="admin-sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <SidebarItem 
            key={item.path} 
            item={item} 
            isActive={location.pathname === item.path}
          />
        ))}
      </ul>
    </div>
  );
};