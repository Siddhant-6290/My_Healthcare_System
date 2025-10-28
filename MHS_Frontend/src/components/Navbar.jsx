import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, LogOut, Menu, X, User, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed w-full z-50 glass-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <Activity className="h-8 w-8 text-blue-400 group-hover:rotate-180 transition-transform duration-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              HealthDiag
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {!user ? (
              <>
                <Link to="/" className="text-gray-300 hover:text-white transition">
                  Home
                </Link>
                <Link to="/login" className="text-gray-300 hover:text-white transition">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={user.role === 'ADMIN' ? '/admin-dashboard' : '/customer-dashboard'}
                  className="flex items-center space-x-2 text-gray-300 hover:text-white transition"
                >
                  <LayoutDashboard className="h-5 w-5" />
                  <span>Dashboard</span>
                </Link>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10">
                    <User className="h-5 w-5 text-blue-400" />
                    <span className="text-white font-medium">{user.username}</span>
                    <span className="text-xs text-gray-400">({user.role})</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-dark border-t border-white/10">
          <div className="px-4 pt-2 pb-4 space-y-3">
            {!user ? (
              <>
                <Link to="/" className="block text-gray-300 hover:text-white py-2">
                  Home
                </Link>
                <Link to="/login" className="block text-gray-300 hover:text-white py-2">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-lg text-white text-center"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={user.role === 'ADMIN' ? '/admin-dashboard' : '/customer-dashboard'}
                  className="block text-gray-300 hover:text-white py-2"
                >
                  Dashboard
                </Link>
                <div className="text-white py-2">
                  {user.username} ({user.role})
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-500/20 text-red-400 px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;