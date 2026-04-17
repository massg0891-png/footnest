import React from 'react';

const SkeletonLoader: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl p-4 animate-pulse">
      <div className="aspect-square rounded-xl bg-white/5 mb-4"></div>
      <div className="space-y-3">
        <div className="h-2 w-1/3 bg-white/5 rounded"></div>
        <div className="h-4 w-3/4 bg-white/10 rounded"></div>
        <div className="h-4 w-1/4 bg-white/20 rounded"></div>
      </div>
    </div>
  );
};

export default SkeletonLoader;
