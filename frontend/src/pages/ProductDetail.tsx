import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Heart, ShoppingBag, ArrowLeft, Star, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (error) {
        toast.error('Product not found');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToWishlist = async () => {
    if (!user) {
      toast.error('Please login to add to wishlist');
      return;
    }
    setAdding(true);
    try {
      await api.post(`/products/${id}/wishlist`);
      toast.success('Added to wishlist!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add to wishlist');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-white"></div>
      </div>
    );
  }

  const isRestricted = product.premiumOnly && (!user || (user.role !== 'premium' && user.role !== 'admin'));

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="glass-card rounded-3xl overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover ${isRestricted ? 'blur-xl' : ''}`}
          />
        </div>

        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">{product.brand}</span>
              {product.premiumOnly && (
                <span className="bg-yellow-500 text-black text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
                  <Star size={10} fill="currentColor" /> Premium Only
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-white">${product.price}</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-white/10 pb-2">Description</h3>
            <p className="text-gray-400 leading-relaxed">
              {product.description}
            </p>
          </div>

          {isRestricted ? (
            <div className="glass p-6 rounded-2xl border-yellow-500/20 space-y-4">
              <div className="flex items-center gap-3 text-yellow-500 font-bold italic">
                <ShieldCheck /> EXCLUSIVE PRODUCT
              </div>
              <p className="text-sm text-gray-400">
                This item is only available for Premium Members. Upgrade your account to unlock this and many other exclusive benefits.
              </p>
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full bg-yellow-500 text-black font-bold py-4 rounded-xl hover:bg-yellow-400 transition-all"
              >
                Upgrade Now
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
                <ShoppingBag size={20} /> Add to Cart
              </button>
              <button
                onClick={handleAddToWishlist}
                disabled={adding}
                className="px-6 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <Heart size={20} className={adding ? 'animate-pulse' : ''} />
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-xl text-center">
              <p className="text-xs text-gray-500 uppercase mb-1">Shipping</p>
              <p className="text-sm font-semibold text-white">Free Worldwide</p>
            </div>
            <div className="glass p-4 rounded-xl text-center">
              <p className="text-xs text-gray-500 uppercase mb-1">Authenticity</p>
              <p className="text-sm font-semibold text-white">100% Certified</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
