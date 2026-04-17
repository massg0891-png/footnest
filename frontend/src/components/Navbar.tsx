import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Heart, User, LogOut, Shield } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
          FOOT<span className="text-gray-400">NEST</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium hover:text-white/70 transition-colors">Home</Link>
          <Link to="/products" className="text-sm font-medium hover:text-white/70 transition-colors">Shop</Link>
          {user && (
            <>
              <Link to="/wishlist" className="text-sm font-medium hover:text-white/70 transition-colors flex items-center gap-2">
                <Heart size={18} /> Wishlist
              </Link>
              <Link to="/dashboard" className="text-sm font-medium hover:text-white/70 transition-colors flex items-center gap-2">
                <User size={18} /> Profile
              </Link>
            </>
          )}
          {!user ? (
            <Link to="/login" className="px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors">
              Login
            </Link>
          ) : (
            <button onClick={handleLogout} className="text-sm font-medium hover:text-red-400 transition-colors flex items-center gap-2">
              <LogOut size={18} /> Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
