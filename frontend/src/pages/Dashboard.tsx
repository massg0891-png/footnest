import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Shield, CreditCard, ShoppingBag, Settings, BadgeCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

const Dashboard: React.FC = () => {
  const { user, login } = useAuth();

  const handleUpgrade = async () => {
    try {
      const { data } = await api.put('/auth/upgrade');
      login(data);
      toast.success('You are now a Premium Member!');
    } catch (error) {
      toast.error('Failed to upgrade');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          <div className="glass-card p-6 rounded-2xl mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-gray-700 to-gray-900 flex items-center justify-center text-2xl font-bold mb-4">
              {user?.name.charAt(0)}
            </div>
            <h2 className="font-bold text-xl">{user?.name}</h2>
            <p className="text-gray-500 text-sm mb-4">{user?.email}</p>
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              user?.role === 'admin' ? 'bg-red-500/20 text-red-500' :
              user?.role === 'premium' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-blue-500/20 text-blue-500'
            }`}>
              {user?.role} Account
            </span>
          </div>

          <button className="w-full flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all font-medium">
            <User size={18} /> Profile Info
          </button>
          <button className="w-full flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all font-medium text-gray-400">
            <ShoppingBag size={18} /> My Orders
          </button>
          <button className="w-full flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all font-medium text-gray-400">
            <CreditCard size={18} /> Billing
          </button>
          <button className="w-full flex items-center gap-3 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all font-medium text-gray-400">
            <Settings size={18} /> Settings
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-8">
          <div className="glass p-8 rounded-3xl relative overflow-hidden">
            <div className="relative z-10">
              <h1 className="text-3xl font-bold mb-4">Hello, {user?.name.split(' ')[0]}!</h1>
              <p className="text-gray-400 max-w-lg mb-8">
                Welcome to your personal dashboard. Here you can manage your orders, wishlist, and account settings.
              </p>

              {user?.role === 'user' && (
                <div className="bg-yellow-500/10 border border-yellow-500/20 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-yellow-500 p-3 rounded-xl text-black">
                      <Shield size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Upgrade to Premium</h3>
                      <p className="text-sm text-gray-400">Unlock exclusive footwear and early access.</p>
                    </div>
                  </div>
                  <button
                    onClick={handleUpgrade}
                    className="bg-yellow-500 text-black px-6 py-3 rounded-xl font-bold hover:bg-yellow-400 transition-all whitespace-nowrap"
                  >
                    Upgrade Now
                  </button>
                </div>
              )}

              {user?.role === 'premium' && (
                <div className="bg-yellow-500/10 border border-yellow-500/20 p-6 rounded-2xl flex items-center gap-4">
                  <div className="bg-yellow-500 p-2 rounded-lg text-black">
                    <BadgeCheck size={20} />
                  </div>
                  <span className="font-bold text-yellow-500 uppercase tracking-widest text-sm">Premium Member Active</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-2xl">
              <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Quick Stats</h4>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-3xl font-bold">0</p>
                  <p className="text-sm text-gray-400">Orders completed</p>
                </div>
                <ShoppingBag className="text-white/10" size={48} />
              </div>
            </div>
            <div className="glass p-6 rounded-2xl">
              <h4 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">Premium Status</h4>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-3xl font-bold">{user?.role === 'user' ? 'Free' : 'Pro'}</p>
                  <p className="text-sm text-gray-400">Current tier</p>
                </div>
                <Shield className="text-white/10" size={48} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
