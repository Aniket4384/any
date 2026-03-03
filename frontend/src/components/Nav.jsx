import { Bell } from "lucide-react";
import { useSelector } from 'react-redux';
import { useState } from 'react';

export default function Nav() {
  const { user } = useSelector((state) => state.auth);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const getInitial = () => {
    if (user?.firstName) {
      return user.firstName.charAt(0).toUpperCase();
    }
    if (user?.name) {
      return user.name.charAt(0).toUpperCase();
    }
    return 'A';
  };

  const getEmail = () => {
    if (user?.email) return user.email;
    return 'admin@company.com';
  };

  return (
    <div className="h-16 bg-white shadow-sm flex items-center justify-end px-6 lg:justify-between">
      {/* Left Section - Hidden on mobile, visible on desktop */}
      <div className="hidden lg:block">
        <h1 className="text-xl font-semibold text-gray-800">
          Dashboard
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        <Bell className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-800 transition-colors" />

        <div className="relative">
          <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-700">
                {user?.firstName || user?.name || 'Admin'}
              </p>
              <p className="text-xs text-gray-500 truncate max-w-[150px]">
                {getEmail()}
              </p>
            </div>

            <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold shadow-sm hover:bg-indigo-700 transition-colors">
              {getInitial()}
            </div>
          </div>

          {/* Optional dropdown menu - you can add this later if needed */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 border border-gray-100 z-50">
              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                Profile
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}