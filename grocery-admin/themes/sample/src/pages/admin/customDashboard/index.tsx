import React from 'react';
import AdminDashboard from '../../../componets/AdminDashboard';

export default function CustomAdminPage() {
  return <AdminDashboard />;
}

// This is required for EverShop routing
export const layout = {
  areaId: 'body',
  sortOrder: 1
};