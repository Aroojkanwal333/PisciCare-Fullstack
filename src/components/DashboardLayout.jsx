import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';
import './DashboardLayout.css';

const DashboardLayout = () => {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main-content">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;