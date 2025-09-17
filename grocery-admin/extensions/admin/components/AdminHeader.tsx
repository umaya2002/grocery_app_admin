import React, { useState } from 'react';
// import { Link } from 'react-router-dom';

interface User {
  name: string;
  email: string;
  avatar?: string;
}

export const AdminHeader: React.FC = () => {
  const [user] = useState<User>({
    name: 'Admin User',
    email: 'admin@yourstore.com'
  });

  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);

  return (
    <header className="admin-header">
      <div className="header-content">
        <div className="logo">
          <a href="/admin">
            <h2>Your Custom Admin</h2>
          </a>
        </div>
        
        <div className="header-actions">
          <div className="user-dropdown">
            <button 
              className="user-trigger"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <span>{user.name}</span>
              <span className="dropdown-arrow">▼</span>
            </button>
            
            {dropdownOpen && (
              <div className="dropdown-menu">
                <a href="/admin/profile" className="dropdown-item">
                  Profile
                </a>
                <a href="/admin/settings" className="dropdown-item">
                  Settings
                </a>
                <hr className="dropdown-divider" />
                <button className="dropdown-item logout-btn">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};