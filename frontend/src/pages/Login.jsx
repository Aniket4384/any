import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import axios from 'axios'
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/authSlice';

/**
 * A modern login page UI with email/password, brand details, and contact info.
 * Built with React and Tailwind CSS - Optimized to fit without scrolling.
 */
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const[err,setErr] = useState("")
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleSubmit = async(e) => {
    e.preventDefault();
    const loginData = {email, password};
    try {
        const response = await axios.post("http://localhost:3000/auth/login",loginData,{withCredentials:true})
        console.log("About to dispatch");
dispatch(setUser(response?.data?.user));
console.log("Dispatched successfully");
        if(response?.data?.user.role==="admin"){
            navigate("/adminDashboard")
        }
        if(response?.data?.user.role==="employee"){
            navigate("/employ")
        }
       
    } catch (error) {
        console.log(error?.response?.data?.message)
        setErr(error?.response?.data?.message || "Login failed")
    }
    
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 flex items-center justify-center p-4 font-sans">
      {/* Main card - reduced height and padding */}
      <div className="max-w-md w-full bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl px-6 py-5 border border-white/30">
        {/* Header with brand - reduced text sizes */}
        <div className="text-center mb-3">
          <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 to-purple-700">
            Welcome to
          </h1>
          <h2 className="text-xl font-bold text-gray-800 mt-0 leading-tight">
            GARG Accounting <span className="text-indigo-600">&</span> Taxation
          </h2>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-0.5 rounded-full">
              Payroll System
            </span>
          </div>
          <p className="text-gray-600 mt-1 text-sm font-medium flex items-center justify-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            Professional Services • Budget-Friendly Pricing
          </p>
        </div>

        {/* Form - compact spacing */}
        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-gray-700 mb-0.5 ml-1">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 12H8m12 0a4 4 0 01-8 0 4 4 0 018 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h18M3 16h18" />
                </svg>
              </span>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-xl bg-white/70 focus:bg-white focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-gray-700 mb-0.5 ml-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-9 pr-10 py-2 text-sm border border-gray-300 rounded-xl bg-white/70 focus:bg-white focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-600 hover:text-indigo-600 focus:outline-none"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-700 to-purple-700 text-white font-bold py-2 px-4 rounded-xl shadow-lg hover:scale-[1.01] hover:shadow-xl transform transition duration-200 focus:ring-4 focus:ring-indigo-300 focus:outline-none text-sm"
          >
            Login
          </button>

          {/* Forgot password link */}
          <div className="text-right">
            <a href="#" className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline transition">
              Forgot password?
            </a>
          </div>
        </form>

        {/* New Company Signup Link - Added exactly as requested */}
        <div className="mt-4 text-center">
          <Link 
            to="/signup" 
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-indigo-700 hover:text-indigo-900 transition-colors duration-200 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl w-full border border-indigo-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            New Company? Sign Up
          </Link>
        </div>

        {/* Footer info - compact */}
        <div className="mt-3 text-center border-t border-gray-200 pt-3 space-y-1">
          <p className="text-gray-500 text-xs flex items-center justify-center gap-1">
            <span className="font-mono bg-gray-100 px-2 py-0.5 rounded-md text-[10px]">Version 1.0</span>
          </p>
          <p className="text-gray-700 text-sm font-medium">
            © GARG Accounting & Taxation
          </p>
          <p className="text-gray-600 text-xs flex items-center justify-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Contact: 7876380280
          </p>
        </div>

        {/* Decorative element */}
        <div className="mt-2 flex justify-center space-x-1">
          <span className="w-1.5 h-1.5 bg-indigo-300 rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-purple-300 rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-pink-300 rounded-full"></span>
        </div>
        <div>
            <p className="text-red-500 text-sm text-center">{err}</p>
        </div>
      </div>
    </div>
  );
};

export default Login;