'use client';
import { useRouter } from 'next/navigation';

export default function NFTCard({ id, image, title, price, rarity, onClick }) {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
    if (id) {
      router.push(`/nft/${id}`);
    }
  };

  const getRarityColor = (rarity) => {
    switch (rarity?.toLowerCase()) {
      case 'legendary':
        return 'from-yellow-500/30 to-orange-500/30 border-yellow-500/50 text-yellow-400';
      case 'epic':
        return 'from-purple-500/30 to-pink-500/30 border-purple-500/50 text-purple-400';
      case 'rare':
        return 'from-blue-500/30 to-cyan-500/30 border-blue-500/50 text-blue-400';
      default:
        return 'from-gray-500/30 to-gray-400/30 border-gray-500/50 text-gray-400';
    }
  };

  return (
    <div 
      className="glass-card-3d glass-card-3d-hover glass-inner-glow rounded-2xl overflow-hidden cursor-pointer group"
      onClick={handleClick}
    >
      {/* 3D Depth Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent rounded-2xl"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-card-darker/20 to-transparent rounded-2xl"></div>
      
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/20 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10"></div>
        
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Rarity Badge */}
        <div className="absolute top-4 right-4 z-20">
          <div className={`glass-card-3d px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${getRarityColor(rarity)}`}>
            {rarity}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 relative z-10">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors duration-300">
          {title}
        </h3>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white/60 text-sm">Price</p>
            <p className="text-2xl font-bold text-red-400">{price} SUI</p>
          </div>
        </div>
        
        {/* Enhanced Action Button */}
        <button className="w-full glass-card-3d glass-card-3d-hover py-3 rounded-xl font-bold text-white bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 hover:from-red-500/30 hover:to-orange-500/30 hover:border-red-500/50 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-red-500/25">
          View Details
        </button>
      </div>
    </div>
  );
}