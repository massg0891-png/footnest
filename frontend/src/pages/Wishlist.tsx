import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { Heart } from 'lucide-react';

const Wishlist: React.FC = () => {
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const { data } = await api.get('/auth/profile');
        setWishlist(data.wishlist);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-red-500/20 p-3 rounded-2xl text-red-500">
          <Heart size={32} fill="currentColor" />
        </div>
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Your Wishlist</h1>
          <p className="text-gray-400">Items you've saved for later.</p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[...Array(4)].map((_, i) => <SkeletonLoader key={i} />)}
        </div>
      ) : wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass rounded-3xl">
          <p className="text-gray-500 text-lg">Your wishlist is empty.</p>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
