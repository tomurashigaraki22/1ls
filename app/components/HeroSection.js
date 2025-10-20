'use client';

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-black pt-20 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Main Hero Card */}
        <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-3xl border-2 border-cyan-400 p-8 mb-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Character Image */}
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop"
                alt="Russian Roulette Character"
                className="w-full max-w-sm mx-auto rounded-2xl"
              />
              {/* ONE LAST SHOT Badge */}
              <div className="absolute top-4 right-4">
                <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                  ONE LAST SHOT
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                If a game of Russian roulette was the only thing that 
                stood between you and a million dollars.
                <br />
                <span className="text-red-400">Would you play?</span>
              </h1>

              <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
                <span className="text-white text-lg">Claim 1,000,000 Shooters for $1.00</span>
                <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-bold transition-colors">
                  Claim Now
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-700">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-2">143,741,830,526</div>
              <div className="text-gray-400 uppercase tracking-wide">SHOOTERS MINTED</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-2">143,789,093,958</div>
              <div className="text-gray-400 uppercase tracking-wide">WILL BE BURNED</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-2">14,444</div>
              <div className="text-gray-400 uppercase tracking-wide">WILL SURVIVE</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {['Lobby', 'Marketplace', 'How It Works', 'Claim', 'Reward', 'Dates'].map((tab, index) => (
            <button 
              key={tab}
              className={`px-6 py-3 rounded-full font-semibold transition-colors ${
                index === 0 
                  ? 'bg-white text-black' 
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}