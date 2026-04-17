import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';
import { ShieldAlert } from 'lucide-react';

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/admin/login', { email, password });
      if (data.role !== 'admin') {
        toast.error('Not authorized as admin');
        return;
      }
      login(data);
      toast.success('Admin Authenticated');
      navigate('/admin/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Admin login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="inline-flex p-4 rounded-3xl bg-red-500/10 text-red-500 mb-6">
            <ShieldAlert size={48} />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter">ADMIN PORTAL</h1>
          <p className="text-gray-500 mt-2 italic font-mono uppercase tracking-widest text-[10px]">Restricted Area - Authorized Personnel Only</p>
        </div>

        <form onSubmit={handleSubmit} className="glass p-8 rounded-3xl space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Admin Identity</label>
              <input
                type="email"
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-1 focus:ring-red-500/50 font-mono transition-all"
                placeholder="admin@footnest.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Access Key</label>
              <input
                type="password"
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-1 focus:ring-red-500/50 font-mono transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white font-bold py-4 rounded-xl hover:bg-red-500 transition-all uppercase tracking-[0.2em] text-xs shadow-[0_0_20px_rgba(220,38,38,0.3)] disabled:opacity-50"
          >
            {loading ? 'Decrypting...' : 'Authenticate'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
