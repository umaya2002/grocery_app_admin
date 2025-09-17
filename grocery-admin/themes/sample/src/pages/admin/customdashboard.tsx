import React from 'react';

const CustomAdminDashboard: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Custom Admin Dashboard</h1>
      <p>Your custom admin panel is working!</p>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px',
        marginTop: '20px'
      }}>
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h3>Orders</h3>
          <p style={{ fontSize: '2em', margin: '10px 0', color: '#4f46e5' }}>150</p>
        </div>
        
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h3>Products</h3>
          <p style={{ fontSize: '2em', margin: '10px 0', color: '#059669' }}>89</p>
        </div>
        
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <h3>Customers</h3>
          <p style={{ fontSize: '2em', margin: '10px 0', color: '#dc2626' }}>234</p>
        </div>
      </div>
    </div>
  );
};

export default CustomAdminDashboard;

// EverShop component configuration
export const layout = {
  areaId: 'body',
  sortOrder: 1
};

export const query = `
  query {
    currentAdmin: currentAdmin {
      adminId
      email  
      fullName
    }
  }
`;