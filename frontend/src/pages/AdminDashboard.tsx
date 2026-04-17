import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Users, Package, TrendingUp, Plus, Edit, Trash2, X, Star } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState({ userCount: 0, productCount: 0 });
  const [users, setUsers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '', brand: '', price: '', image: '', description: '', premiumOnly: false
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, usersRes, productsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/products')
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setProducts(productsRes.data);
    } catch (error) {
      toast.error('Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/admin/products/${id}`);
      toast.success('Product deleted');
      fetchData();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const handleTogglePremium = async (userId: string) => {
    try {
      await api.put(`/admin/users/${userId}/premium`);
      toast.success('User status updated');
      fetchData();
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const handleSubmitProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.put(`/admin/products/${editingProduct._id}`, formData);
        toast.success('Product updated');
      } else {
        await api.post('/admin/products', formData);
        toast.success('Product added');
      }
      setShowProductModal(false);
      setEditingProduct(null);
      setFormData({ name: '', brand: '', price: '', image: '', description: '', premiumOnly: false });
      fetchData();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const openEdit = (product: any) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      description: product.description,
      premiumOnly: product.premiumOnly
    });
    setShowProductModal(true);
  };

  if (loading) return <div className="p-10 text-center">Loading Management Suite...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">System overview and management.</p>
        </div>
        <button
          onClick={() => {
            setEditingProduct(null);
            setFormData({ name: '', brand: '', price: '', image: '', description: '', premiumOnly: false });
            setShowProductModal(true);
          }}
          className="bg-white text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-200 transition-all"
        >
          <Plus size={20} /> Add Product
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-8 rounded-3xl">
          <div className="flex justify-between items-start mb-4">
            <Users className="text-blue-500" size={32} />
            <TrendingUp className="text-green-500" size={20} />
          </div>
          <p className="text-4xl font-bold">{stats.userCount}</p>
          <p className="text-gray-500 text-sm font-medium uppercase tracking-widest mt-1">Total Users</p>
        </div>
        <div className="glass p-8 rounded-3xl">
          <Package className="text-purple-500" size={32} />
          <p className="text-4xl font-bold mt-4">{stats.productCount}</p>
          <p className="text-gray-500 text-sm font-medium uppercase tracking-widest mt-1">Total Products</p>
        </div>
        <div className="glass p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent">
          <TrendingUp className="text-yellow-500" size={32} />
          <p className="text-4xl font-bold mt-4">${products.reduce((acc, p) => acc + p.price, 0).toLocaleString()}</p>
          <p className="text-gray-500 text-sm font-medium uppercase tracking-widest mt-1">Inventory Value</p>
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <Users size={24} /> User Management
          </h2>
          <div className="glass rounded-3xl overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {users.map(u => (
                  <tr key={u._id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold">{u.name}</p>
                      <p className="text-xs text-gray-500">{u.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        u.role === 'admin' ? 'bg-red-500/20 text-red-500' : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleTogglePremium(u._id)}
                        className={`text-gray-500 hover:text-white transition-colors px-2 py-1 rounded border border-white/10 text-xs`}
                        title="Toggle Premium Status"
                      >
                        {u.role === 'premium' ? 'Revoke Premium' : 'Make Premium'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <Package size={24} /> Product Management
          </h2>
          <div className="glass rounded-3xl overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {products.map(p => (
                  <tr key={p._id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-4">
                      <img src={p.image} className="w-10 h-10 rounded-lg object-cover bg-white/5" alt="" />
                      <div>
                        <p className="font-semibold line-clamp-1">{p.name}</p>
                        {p.premiumOnly && <span className="text-[10px] text-yellow-500 flex items-center gap-1"><Star size={8} fill="currentColor" /> Premium</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono">${p.price}</td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button onClick={() => openEdit(p)} className="text-gray-500 hover:text-white transition-colors">
                        <Edit size={16} />
                      </button>
                      <button onClick={() => handleDeleteProduct(p._id)} className="text-gray-500 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <div className="glass-card w-full max-w-2xl rounded-3xl overflow-hidden relative">
            <button
              onClick={() => setShowProductModal(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
            <form onSubmit={handleSubmitProduct} className="p-10 space-y-6">
              <h3 className="text-2xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Product Name</label>
                  <input
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Brand</label>
                  <input
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
                    value={formData.brand}
                    onChange={e => setFormData({...formData, brand: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Price ($)</label>
                  <input
                    type="number"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Image URL</label>
                  <input
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
                    value={formData.image}
                    onChange={e => setFormData({...formData, image: e.target.value})}
                    required
                  />
                </div>
                <div className="col-span-full">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Description</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-white/20 transition-all h-32"
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    required
                  />
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="premiumOnly"
                    className="w-5 h-5 accent-yellow-500"
                    checked={formData.premiumOnly}
                    onChange={e => setFormData({...formData, premiumOnly: e.target.checked})}
                  />
                  <label htmlFor="premiumOnly" className="text-sm font-medium text-gray-300">Premium Only Access</label>
                </div>
              </div>
              <button type="submit" className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all">
                {editingProduct ? 'Update Product' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
