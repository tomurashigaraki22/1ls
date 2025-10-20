'use client';

export default function CharacterGrid() {
  const characters = [
    {
      id: 1,
      name: "Bagel #37,209,409.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
      owner: "0x01232...",
      odds: "0.00",
      allocation: "1400",
      online: true
    },
    {
      id: 2,
      name: "Bill #47,548,061",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
      owner: "@ulux",
      odds: "0.00",
      allocation: "1400",
      online: true
    },
    {
      id: 3,
      name: "Bob #7,338,153",
      image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=300&h=300&fit=crop",
      owner: "0x01232...",
      odds: "0.00",
      allocation: "1400",
      online: true
    },
    {
      id: 4,
      name: "Chicken #320,952,410",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=300&fit=crop",
      owner: "@ulux",
      odds: "0.00",
      allocation: "1400",
      online: true
    },
    {
      id: 5,
      name: "Preacher #37,209,409.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
      owner: "0x01232...",
      odds: "0.00",
      allocation: "1400",
      online: true
    },
    {
      id: 6,
      name: "Rocket #37,209,409.",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
      owner: "@ulux",
      odds: "0.00",
      allocation: "1400",
      online: true
    },
    {
      id: 7,
      name: "Slurp#37,209,409.",
      image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=300&h=300&fit=crop",
      owner: "0x01232...",
      odds: "0.00",
      allocation: "1400",
      online: true
    },
    {
      id: 8,
      name: "Bill #47,548,061",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=300&fit=crop",
      owner: "@ulux",
      odds: "0.00",
      allocation: "1400",
      online: true
    }
  ];

  return (
    <section className="py-12 px-6 bg-black">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {characters.map((character) => (
            <div 
              key={character.id} 
              className="group glass-card-3d glass-card-3d-hover glass-inner-glow overflow-hidden cursor-pointer"
            >
              {/* 3D Depth Layers */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/[0.03] opacity-60"></div>
              
              {/* Character Image */}
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={character.image} 
                  alt={character.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                {/* Image Overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>

              {/* Character Info */}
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

                {/* Online Status */}
                <div className="flex items-center justify-center">
                  <div className="flex items-center space-x-2 text-green-400 text-sm font-semibold">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
                    <span>Online</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}