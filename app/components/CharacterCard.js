'use client';

export default function CharacterCard({ character }) {
  return (
    <div className="group glass-card-3d glass-card-3d-hover glass-inner-glow overflow-hidden cursor-pointer">
      {/* 3D Depth Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/[0.03] opacity-60"></div>
      
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={character.image} 
          alt={character.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        {/* Image Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      </div>
      
      <div className="relative p-6 bg-gradient-to-b from-card-dark/50 to-card-darker/80 backdrop-blur-sm">
        <h3 className="text-white font-bold text-lg mb-4 group-hover:text-cyan-300 transition-colors duration-300">
          {character.name}
        </h3>
        
        <div className="grid grid-cols-3 gap-3 text-xs mb-6">
          <div className="text-center">
            <div className="text-gray-500 uppercase font-semibold mb-1">OWNER</div>
            <div className="text-white/90 font-bold">{character.owner}</div>
          </div>
          <div className="text-center">
            <div className="text-gray-500 uppercase font-semibold mb-1">ODDS</div>
            <div className="text-white/90 font-bold">{character.odds}</div>
          </div>
          <div className="text-center">
            <div className="text-gray-500 uppercase font-semibold mb-1">ALLOCATION</div>
            <div className="text-white/90 font-bold">{character.allocation}</div>
          </div>
        </div>
        
        <div className="flex items-center justify-center">
          <div className="flex items-center space-x-2 text-green-400 text-sm font-semibold">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
            <span>Online</span>
          </div>
        </div>
      </div>
    </div>
  );
}