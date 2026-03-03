import React from 'react';
import Sidebar from '../components/Sidebar';
import Nav from '../components/nav';
import DashboardMiddle from '../components/DashboardMiddle'; // Import the new component
import { Outlet } from 'react-router';

const Admindashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col w-full lg:w-auto">
        {/* Navbar */}
        <Nav />

        {/* Page Content */}
        <div className="p-4 lg:p-6 pt-16 lg:pt-6 mt-0 lg:mt-0">
          <div className="lg:hidden h-4" /> {/* Spacer for mobile menu button */}
          
          {/* Dashboard Middle Section */}
          <DashboardMiddle />
          
          {/* Other routes will be rendered here */}
          <div className="mt-6">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admindashboard;