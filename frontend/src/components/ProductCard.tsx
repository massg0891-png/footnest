import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
    premiumOnly: boolean;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/products/${product._id}`} className="group">
      <div className="glass-card rounded-2xl overflow-hidden p-4 relative">
        {product.premiumOnly && (
          <div className="absolute top-6 left-6 z-10 bg-yellow-500 text-black text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
            <Star size={10} fill="currentColor" /> Premium
          </div>
        )}
        <div className="aspect-square rounded-xl overflow-hidden bg-white/5 mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="space-y-1">
          <p className="text-xs text-gray-400 uppercase tracking-widest">{product.brand}</p>
          <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
          <p className="text-white font-bold text-xl">${product.price}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
