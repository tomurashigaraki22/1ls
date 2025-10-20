'use client';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';

// Custom SVG Icons
const ArrowLeftIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

const HeartIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const HeartSolidIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
  </svg>
);

const ShareIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
  </svg>
);

export default function NFTDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('History');

  // Mock NFT data - in real app, fetch based on params.id
  const nftData = {
    id: params.id,
    name: "Lil Slurp #37,209,409.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop",
    price: "17 SUI",
    priceUSD: "12 USDC",
    owner: "0x6...656",
    creator: "0x6...656",
    collection: "Hell Angels Characters",
    description: "A Lil Slurp from the collection.",
    rarity: "legendary",
    attributes: [
      { trait: "Background", value: "Blue", rarity: "15%" },
      { trait: "Body", value: "White", rarity: "25%" },
      { trait: "Eyes", value: "Normal", rarity: "45%" },
      { trait: "Mouth", value: "Smile", rarity: "30%" }
    ],
    history: [
      { event: "Listed", price: "17 SUI", from: "0x6...656", date: "2 hours ago" },
      { event: "Transfer", price: "-", from: "0x6...656", to: "0x8...892", date: "1 day ago" },
      { event: "Mint", price: "5 SUI", from: "0x0...000", to: "0x6...656", date: "3 days ago" }
    ]
  };

  const relatedNFTs = [
    {
      id: 1,
      name: "Lil Slurp #37,209,409.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
      price: "6.25 SUI",
      rarity: "epic"
    },
    {
      id: 2,
      name: "Street Preacher #47,544.0",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
      price: "8.89 SUI",
      rarity: "rare"
    },
    {
      id: 3,
      name: "Street Preacher #7,238,153",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop",
      price: "12.5 SUI",
      rarity: "legendary"
    },
    {
      id: 4,
      name: "Street Preacher #250,892",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
      price: "15.2 SUI",
      rarity: "epic"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="glass-card-3d border-b border-white/10 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="glass-card-3d glass-card-3d-hover p-3 rounded-xl"
          >
            <ArrowLeftIcon className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className="glass-card-3d glass-card-3d-hover p-3 rounded-xl"
            >
              {isLiked ? (
                <HeartSolidIcon className="w-6 h-6 text-red-500" />
              ) : (
                <HeartIcon className="w-6 h-6" />
              )}
            </button>
            <button className="glass-card-3d glass-card-3d-hover p-3 rounded-xl">
              <ShareIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* NFT Image */}
          <div className="glass-card-3d glass-card-3d-hover glass-inner-glow p-8 rounded-3xl">
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent z-10"></div>
              <img 
                src={nftData.image} 
                alt={nftData.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* NFT Details */}
          <div className="space-y-8">
            {/* Title and Price */}
            <div className="glass-card-3d glass-inner-glow p-8 rounded-3xl">
              <h1 className="text-4xl font-black mb-4">{nftData.name}</h1>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-red-500 to-orange-500"></div>
                <span className="text-white/60">{nftData.owner}</span>
              </div>
              
              <div className="mb-8">
                <p className="text-white/60 mb-2">Current Price</p>
                <div className="flex items-baseline gap-4">
                  <span className="text-3xl font-bold text-red-500">{nftData.price}</span>
                  <span className="text-white/60">{nftData.priceUSD}</span>
                </div>
              </div>

              <button className="w-full glass-card-3d glass-card-3d-hover glass-inner-glow py-4 rounded-2xl font-bold text-lg bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 hover:from-red-500/30 hover:to-orange-500/30 transition-all duration-300">
                Purchase Now
              </button>
            </div>

            {/* Tabs */}
            <div className="glass-card-3d glass-inner-glow rounded-3xl overflow-hidden">
              <div className="flex border-b border-white/10">
                {['History', 'Offer', 'Owner'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-4 px-6 font-medium transition-all duration-300 ${
                      activeTab === tab 
                        ? 'bg-red-500/20 text-red-400 border-b-2 border-red-500' 
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === 'History' && (
                  <div className="space-y-4">
                    {nftData.history.map((event, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 glass-card-3d rounded-xl">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{event.event}</span>
                            <span className="text-white/60 text-sm">{event.date}</span>
                          </div>
                          <div className="text-white/60 text-sm">
                            {event.price && `${event.price} • `}
                            {event.from && `From ${event.from}`}
                            {event.to && ` to ${event.to}`}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Offer' && (
                  <div className="text-center py-8">
                    <p className="text-white/60 mb-4">No offers yet</p>
                    <button className="glass-card-3d glass-card-3d-hover px-6 py-3 rounded-xl font-medium">
                      Make an Offer
                    </button>
                  </div>
                )}

                {activeTab === 'Owner' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 glass-card-3d rounded-xl">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-orange-500"></div>
                      <div>
                        <p className="font-medium">Owner</p>
                        <p className="text-white/60">{nftData.owner}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 glass-card-3d rounded-xl">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                      <div>
                        <p className="font-medium">Creator</p>
                        <p className="text-white/60">{nftData.creator}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Details */}
          <div className="glass-card-3d glass-inner-glow p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-6">Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-white/60">Contract</span>
                <span className="font-mono">0x6...656</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Token ID</span>
                <span className="font-mono">{nftData.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Blockchain</span>
                <span>SUI</span>
              </div>
            </div>
          </div>

          {/* Descriptions */}
          <div className="glass-card-3d glass-inner-glow p-8 rounded-3xl">
            <h3 className="text-2xl font-bold mb-6">Descriptions</h3>
            <p className="text-white/80">{nftData.description}</p>
          </div>
        </div>

        {/* Related NFTs */}
        <div className="glass-card-3d glass-inner-glow p-8 rounded-3xl">
          <h3 className="text-3xl font-bold mb-8">Hell Angels Characters</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {relatedNFTs.map((nft) => (
              <div key={nft.id} className="glass-card-3d glass-card-3d-hover glass-inner-glow rounded-2xl overflow-hidden cursor-pointer">
                <div className="relative aspect-square">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent z-10"></div>
                  <img 
                    src={nft.image} 
                    alt={nft.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold mb-2 truncate">{nft.name}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-red-400 font-bold">{nft.price}</span>
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                      nft.rarity === 'legendary' ? 'bg-yellow-500/20 text-yellow-400' :
                      nft.rarity === 'epic' ? 'bg-purple-500/20 text-purple-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {nft.rarity}
                    </span>
                  </div>
                  <button className="w-full mt-4 glass-card-3d glass-card-3d-hover py-2 rounded-xl text-sm font-medium bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 transition-all duration-300">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2">
            <button className="w-10 h-10 glass-card-3d glass-card-3d-hover rounded-full flex items-center justify-center">
              ←
            </button>
            <button className="w-10 h-10 glass-card-3d glass-card-3d-hover rounded-full flex items-center justify-center">
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}