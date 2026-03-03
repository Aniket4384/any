import React, { useEffect } from 'react';
import { Users, Edit2, Trash2, UserCircle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setEmploys } from '../redux/emplosySlice';
import axios from 'axios';

const DashboardMiddle = () => {
  const dispatch = useDispatch();
  const employs = useSelector((state) => state.employ?.list || []);
  console.log(employs)
  
  useEffect(() => {
    const fetchEmploys = async () => {
      try {
        const response = await axios.get("http://localhost:3000/employ/getEmploy", { 
          withCredentials: true 
        });
        console.log(response);
        dispatch(setEmploys(response.data.employees));
      } catch (error) {
        console.error("Error fetching employees:", error);
      }
    };

    fetchEmploys();
  }, [dispatch]);

  // Total number of employees
  const totalEmployees = employs.length;

  // Handle employee click
  const handleEmployeeClick = (employee) => {
    console.log('Employee clicked:', employee);
    // Navigate to employee details page
    // navigate(`/admin/employees/${employee._id || employee.id}`);
  };

  // Handle edit
  const handleEdit = (e, employee) => {
    e.stopPropagation(); // Prevent triggering the parent click
    console.log('Edit employee:', employee);
    // Open edit modal or navigate to edit page
  };

  // Handle delete
  const handleDelete = async (e, employee) => {
    e.stopPropagation(); // Prevent triggering the parent click
    
    if (window.confirm(`Are you sure you want to delete ${employee.name}?`)) {
      try {
        // Call delete API
        await axios.delete(`http://localhost:3000/employ/deleteEmploy/${employee._id}`, {
          withCredentials: true
        });
        
        // Update Redux state by filtering out the deleted employee
        const updatedEmploys = employs.filter(emp => emp._id !== employee._id);
        dispatch(setEmploys(updatedEmploys));
        
        console.log('Deleted:', employee._id);
      } catch (error) {
        console.error("Error deleting employee:", error);
        alert("Failed to delete employee. Please try again.");
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title - Mobile visible */}
      <div className="lg:hidden">
        <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back, Admin</p>
      </div>

      {/* Total Employees Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 hover:border-gray-200 group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Employees</p>
              <p className="text-3xl font-bold text-gray-800 mt-2 group-hover:text-gray-900 transition-colors">
                {totalEmployees}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Employees Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Employee Directory</h2>
          <p className="text-sm text-gray-500 mt-0.5">Click on employee name to view details</p>
        </div>

        {/* Employees List - Dynamically grows */}
        <div className="divide-y divide-gray-100">
          {employs.map((employee) => (
            <div
              key={employee._id || employee.id}
              className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors group"
            >
              {/* Employee Info - Clickable */}
              <div 
                className="flex items-center gap-4 flex-1 cursor-pointer"
                onClick={() => handleEmployeeClick(employee)}
              >
                {/* Avatar with first letter */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg shadow-sm">
                  {employee.name?.charAt(0) || '?'}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 group-hover:text-indigo-600 transition-colors">
                    {employee.name || 'No Name'}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-gray-500 mt-0.5">
                    <span>{employee.role || employee.designation || 'No Role'}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>{employee.department || 'No Department'}</span>
                  </div>
                </div>
              </div>

              {/* Email and Actions */}
              <div className="flex items-center gap-6">
                <span className="text-sm text-gray-500 hidden md:block">
                  {employee.email || 'No Email'}
                </span>
                
                <div className="flex items-center gap-2">
                  {/* Edit Button */}
                  <button
                    onClick={(e) => handleEdit(e, employee)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                    title="Edit employee"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  
                  {/* Delete Button */}
                  <button
                    onClick={(e) => handleDelete(e, employee)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                    title="Delete employee"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (shown when no employees) */}
        {employs.length === 0 && (
          <div className="px-6 py-12 text-center">
            <UserCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-1">No employees yet</h3>
            <p className="text-sm text-gray-500">Add employees to see them here</p>
          </div>
        )}

        {/* Footer with total count */}
        {employs.length > 0 && (
          <div className="px-6 py-3 bg-gray-50 border-t border-gray-100">
            <p className="text-sm text-gray-600">
              Showing <span className="font-medium">{employs.length}</span> employee{employs.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardMiddle;