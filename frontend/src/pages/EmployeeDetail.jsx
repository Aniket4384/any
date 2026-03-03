import React from 'react';
import { 
  ArrowLeft, 
  Mail, 
  Briefcase, 
  Building, 
  Cake,
  IndianRupee,
  Home,
  Award,
  Percent,
  Wallet,
  User,
  BadgeCheck,
  Download,
  Printer,
  CreditCard,
  Calendar,
  Clock,
  TrendingUp,
  Shield,
  Heart,
  FileText
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmployeeProfile = () => {
  const navigate = useNavigate();

  // Dummy static data
  const employeeData = {
    photo: null, // Will show fallback avatar
    name: "Rahul Sharma",
    employeeId: "EMP001",
    email: "rahul.sharma@company.com",
    designation: "Senior Software Developer",
    department: "Engineering",
    dateOfBirth: "15-05-1992",
    companyName: "Tech Solutions Pvt. Ltd.",
    
    // Salary Information
    basicSalary: 45000,
    hra: 18000,
    incentive: 5000,
    pf: 5400,
    esi: 1125,
    workingDays: 22,
    paidDays: 22
  };

  // Calculate net salary
  const calculateNetSalary = () => {
    const totalEarnings = employeeData.basicSalary + employeeData.hra + employeeData.incentive;
    const totalDeductions = employeeData.pf + employeeData.esi;
    return totalEarnings - totalDeductions;
  };

  const netSalary = calculateNetSalary();
  const totalDeductions = employeeData.pf + employeeData.esi;
  const totalEarnings = employeeData.basicSalary + employeeData.hra + employeeData.incentive;

  // Handle back navigation
  const handleBack = () => {
    navigate('/admin/dashboard');
  };

  // Handle generate salary slip
  const handleGenerateSalarySlip = () => {
    console.log('Generating salary slip for:', employeeData.employeeId);
    alert('Salary slip generated successfully!');
    // In real app, this would trigger PDF download or open salary slip
  };

  // Handle print
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Back to Dashboard Button */}
      <div className="max-w-6xl mx-auto mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 hover:text-indigo-600 border border-white/50 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </button>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 hover:text-purple-600 border border-white/50"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
          
          <button
            onClick={handleGenerateSalarySlip}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-white font-medium hover:from-emerald-600 hover:to-teal-600 group"
          >
            <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Generate Salary Slip
          </button>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="max-w-6xl mx-auto">
        {/* Header Section with Photo */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-6 hover:shadow-2xl transition-all duration-300">
          <div className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 h-32"></div>
          <div className="px-6 pb-6 relative">
            {/* Profile Photo */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 -mt-16">
              <div className="relative group">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center transform group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                  {employeeData.photo ? (
                    <img 
                      src={employeeData.photo} 
                      alt={employeeData.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-16 h-16 text-amber-600" />
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-white animate-pulse"></div>
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs px-2 py-1 rounded-full shadow-lg">
                  Active
                </div>
              </div>
              
              <div className="text-center sm:text-left flex-1">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2 justify-center sm:justify-start">
                  {employeeData.name}
                  <BadgeCheck className="w-6 h-6 text-blue-500" />
                </h1>
                <p className="text-gray-500 flex items-center gap-2 justify-center sm:justify-start mt-2">
                  <span className="bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-medium border border-indigo-100 shadow-sm">
                    {employeeData.employeeId}
                  </span>
                  <span className="bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 px-4 py-1.5 rounded-full text-sm font-medium border border-purple-100 shadow-sm">
                    {employeeData.designation}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-blue-600 font-medium">Monthly Earnings</p>
                <p className="text-xl font-bold text-blue-700">₹{totalEarnings.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-100 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-amber-600 font-medium">Net Salary</p>
                <p className="text-xl font-bold text-amber-700">₹{netSalary.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-amber-100 rounded-lg">
                <Wallet className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-green-600 font-medium">Working Days</p>
                <p className="text-xl font-bold text-green-700">{employeeData.workingDays} Days</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-purple-600 font-medium">Paid Days</p>
                <p className="text-xl font-bold text-purple-700">{employeeData.paidDays} Days</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <Clock className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Basic Information */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 h-full">
              <div className="px-6 py-4 bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <div className="p-1.5 bg-rose-100 rounded-lg">
                    <Heart className="w-5 h-5 text-rose-600" />
                  </div>
                  Basic Information
                </h2>
              </div>
              
              <div className="p-6 space-y-4">
                {/* Email */}
                <div className="flex items-start gap-3 group hover:bg-blue-50 p-3 rounded-xl transition-all duration-300 hover:shadow-md">
                  <div className="p-2.5 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg group-hover:scale-110 transition-transform">
                    <Mail className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm font-semibold text-gray-800">{employeeData.email}</p>
                  </div>
                </div>

                {/* Designation */}
                <div className="flex items-start gap-3 group hover:bg-purple-50 p-3 rounded-xl transition-all duration-300 hover:shadow-md">
                  <div className="p-2.5 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg group-hover:scale-110 transition-transform">
                    <Briefcase className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Designation</p>
                    <p className="text-sm font-semibold text-gray-800">{employeeData.designation}</p>
                  </div>
                </div>

                {/* Department */}
                <div className="flex items-start gap-3 group hover:bg-green-50 p-3 rounded-xl transition-all duration-300 hover:shadow-md">
                  <div className="p-2.5 bg-gradient-to-br from-green-100 to-green-50 rounded-lg group-hover:scale-110 transition-transform">
                    <Building className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Department</p>
                    <p className="text-sm font-semibold text-gray-800">{employeeData.department}</p>
                  </div>
                </div>

                {/* Date of Birth */}
                <div className="flex items-start gap-3 group hover:bg-orange-50 p-3 rounded-xl transition-all duration-300 hover:shadow-md">
                  <div className="p-2.5 bg-gradient-to-br from-orange-100 to-orange-50 rounded-lg group-hover:scale-110 transition-transform">
                    <Cake className="w-4 h-4 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Date of Birth</p>
                    <p className="text-sm font-semibold text-gray-800">{employeeData.dateOfBirth}</p>
                  </div>
                </div>

                {/* Company Name */}
                <div className="flex items-start gap-3 group hover:bg-indigo-50 p-3 rounded-xl transition-all duration-300 hover:shadow-md">
                  <div className="p-2.5 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-lg group-hover:scale-110 transition-transform">
                    <Building className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Company</p>
                    <p className="text-sm font-semibold text-gray-800">{employeeData.companyName}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Salary Information */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="px-6 py-4 bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <div className="p-1.5 bg-emerald-100 rounded-lg">
                    <CreditCard className="w-5 h-5 text-emerald-600" />
                  </div>
                  Salary Information
                </h2>
              </div>
              
              <div className="p-6">
                {/* Earnings Section */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <span className="w-1 h-5 bg-gradient-to-b from-green-400 to-emerald-500 rounded-full"></span>
                    Earnings
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 hover:border-green-300 transition-all duration-300 hover:shadow-md hover:scale-[1.02]">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Basic Salary</span>
                        <span className="font-bold text-gray-800">₹{employeeData.basicSalary.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md hover:scale-[1.02]">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">HRA</span>
                        <span className="font-bold text-gray-800">₹{employeeData.hra.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200 hover:border-amber-300 transition-all duration-300 hover:shadow-md hover:scale-[1.02]">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Incentive</span>
                        <span className="font-bold text-amber-600">₹{employeeData.incentive.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl p-4 border border-violet-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-violet-700">Total Earnings</span>
                        <span className="font-bold text-violet-700">₹{totalEarnings.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Deductions Section */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <span className="w-1 h-5 bg-gradient-to-b from-red-400 to-rose-500 rounded-full"></span>
                    Deductions
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-rose-50 to-red-50 rounded-xl p-4 border border-rose-200 hover:border-rose-300 transition-all duration-300 hover:shadow-md hover:scale-[1.02]">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">PF (12%)</span>
                        <span className="font-bold text-rose-600">₹{employeeData.pf.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-4 border border-orange-200 hover:border-orange-300 transition-all duration-300 hover:shadow-md hover:scale-[1.02]">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">ESI (2.5%)</span>
                        <span className="font-bold text-orange-600">₹{employeeData.esi.toLocaleString()}</span>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-4 border border-pink-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-pink-700">Total Deductions</span>
                        <span className="font-bold text-pink-700">₹{totalDeductions.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Net Salary - Highlighted */}
                <div className="bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 rounded-xl p-6 shadow-lg mb-6 transform hover:scale-[1.02] transition-all duration-300">
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <p className="text-white/90 font-medium flex items-center gap-2">
                        <Wallet className="w-5 h-5" />
                        Net Salary (Take Home)
                      </p>
                      <p className="text-white/80 text-sm mt-1">After all deductions</p>
                    </div>
                    <div className="text-right">
                      <span className="text-4xl font-bold">₹{netSalary.toLocaleString()}</span>
                      <p className="text-white/80 text-sm mt-1">per month</p>
                    </div>
                  </div>
                </div>

                {/* Attendance Summary */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <span className="w-1 h-5 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full"></span>
                    Attendance Summary
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 border border-cyan-200 hover:border-cyan-300 transition-all duration-300 hover:shadow-md hover:scale-[1.02]">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Working Days</span>
                        <span className="font-bold text-cyan-600">{employeeData.workingDays} days</span>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl p-4 border border-teal-200 hover:border-teal-300 transition-all duration-300 hover:shadow-md hover:scale-[1.02]">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Paid Days</span>
                        <span className="font-bold text-teal-600">{employeeData.paidDays} days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;