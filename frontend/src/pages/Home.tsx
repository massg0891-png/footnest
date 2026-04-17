import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products');
        setProducts(data.slice(0, 4));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden rounded-3xl mx-6 mt-6">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=2000')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        </div>

        <div className="relative text-center space-y-6 max-w-3xl px-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
            STEP INTO THE <span className="text-gray-400">FUTURE</span>
          </h1>
          <p className="text-lg text-gray-300">
            Discover the most exclusive footwear collection with FootNest. Premium quality, unmatched style.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/products" className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-all flex items-center gap-2 group">
              Shop Collection <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Products</h2>
            <p className="text-gray-400">Handpicked selections for you.</p>
          </div>
          <Link to="/products" className="text-sm font-semibold hover:text-gray-400 transition-colors flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            [...Array(4)].map((_, i) => <SkeletonLoader key={i} />)
          ) : (
            products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>
      </section>

      {/* Premium Banner */}
      <section className="mx-6">
        <div className="max-w-7xl mx-auto glass rounded-3xl p-12 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-bold">Unlock Premium Access</h2>
            <p className="text-gray-400 max-w-md">
              Get exclusive access to limited edition drops, early sales, and advanced filtering options.
            </p>
          </div>
          <Link to="/dashboard" className="bg-yellow-500 text-black px-10 py-5 rounded-full font-bold hover:bg-yellow-400 transition-all shadow-[0_0_30px_rgba(234,179,8,0.3)]">
            Upgrade to Premium
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
