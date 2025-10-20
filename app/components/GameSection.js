export default function GameSection() {
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-red-900/20 to-black"></div>
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
              Meet the <br />
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                Game Master
              </span>
            </h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Step into the world of high-stakes gaming where every decision matters. 
              Our Game Master ensures fair play while you risk it all for the ultimate rewards.
            </p>
            
            {/* Features */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-white/90">Provably fair gaming mechanics</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-white/90">Real-time blockchain verification</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-white/90">Instant payouts for winners</span>
              </div>
            </div>

            <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-2xl hover:shadow-red-500/50">
              Challenge the Master
            </button>
          </div>

          {/* Game Master Image */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-3xl p-8 border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=face"
                alt="Game Master"
                className="w-full h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-2xl font-bold text-white mb-2">Master Volkov</h3>
                <p className="text-white/80">The ultimate game master with over 10,000 games hosted</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}