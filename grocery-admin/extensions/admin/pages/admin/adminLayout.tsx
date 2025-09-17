import React from 'react';
import {AdminSidebar} from '../../components/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader';
import { AdminLayoutProps } from '../../types/admin';
import './AdminLayout.scss';

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="admin-wrapper custom-admin-theme">
      <AdminHeader />
      
      <div className="admin-container">
        <AdminSidebar />
        
        <main className="admin-main">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;