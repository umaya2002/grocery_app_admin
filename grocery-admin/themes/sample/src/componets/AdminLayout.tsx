import React, { ReactNode } from 'react';

interface AdminLayoutProps {
  children: ReactNode;
  title?: string;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ 
  children, 
  title = "Custom Admin Panel - EverShop" 
}) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <link rel="stylesheet" href="/themes/src/components/admin/AdminDashboard.css" />
      </head>
      <body>
        <div id="admin-root">
          {children}
        </div>
      </body>
    </html>
  );
};

export default AdminLayout;