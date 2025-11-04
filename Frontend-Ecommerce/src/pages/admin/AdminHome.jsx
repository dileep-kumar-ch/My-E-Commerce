import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminHome() {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Welcome to the Admin Dashboard</h1>
      <p>Here you can manage users, view reports, and configure settings.</p>

      <div style={{ marginTop: '40px' }}>
        <Link
          to="/productManage"
          style={{
            display: 'inline-block',
            margin: '10px',
            padding: '12px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          🛍️ Product Management
        </Link>

        <Link
          to="/UserManage"
          style={{
            display: 'inline-block',
            margin: '10px',
            padding: '12px 20px',
            backgroundColor: '#28a745',
            color: 'white',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          👥 User Management
        </Link>
      </div>
    </div>
  );
}
