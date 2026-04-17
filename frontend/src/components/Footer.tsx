import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 py-12 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-xl font-bold mb-4">FOOTNEST</h3>
          <p className="text-gray-400 text-sm max-w-xs">
            The ultimate destination for premium footwear collectors. Experience the next level of shoe shopping.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="/products" className="hover:text-white transition-colors">Shop</a></li>
            <li><a href="/premium" className="hover:text-white transition-colors">Premium Access</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} FootNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
