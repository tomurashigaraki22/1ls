'use client';
import NFTCard from './NFTCard';

export default function MarketplaceSection() {
  const nftItems = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
      title: "Golden Revolver",
      price: "2.5",
      rarity: "legendary"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
      title: "Silver Bullet",
      price: "1.2",
      rarity: "epic"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
      title: "Lucky Charm",
      price: "0.8",
      rarity: "rare"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
      title: "Death's Hand",
      price: "3.1",
      rarity: "legendary"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
      title: "Mystic Cylinder",
      price: "1.5",
      rarity: "epic"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
      title: "Fortune's Favor",
      price: "0.9",
      rarity: "rare"
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
      title: "Crimson Chamber",
      price: "2.2",
      rarity: "epic"
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
      title: "Phantom Trigger",
      price: "1.8",
      rarity: "rare"
    }
  ];

  return (
    <section className="py-20 px-6 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black"></div>
      
      <div className="relative z-10 container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              MARKETPLACE
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Discover rare and powerful items that could change your fate. Each NFT carries its own luck and power.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All Items', 'Legendary', 'Epic', 'Rare', 'Common'].map((filter) => (
            <button 
              key={filter}
              className="glass-card-3d glass-card-3d-hover px-6 py-3 rounded-xl text-white transition-all duration-300"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {nftItems.map((item) => (
            <NFTCard 
              key={item.id}
              id={item.id}
              image={item.image}
              title={item.title}
              price={item.price}
              rarity={item.rarity}
            />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center">
          <button className="glass-card-3d glass-card-3d-hover glass-inner-glow px-8 py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 hover:from-red-500/30 hover:to-orange-500/30 transition-all duration-300">
            Load More Items
          </button>
        </div>
      </div>
    </section>
  );
}