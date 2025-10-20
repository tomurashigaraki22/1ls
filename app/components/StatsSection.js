export default function StatsSection() {
  return (
    <section className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900"></div>
      
      <div className="relative z-10 container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          What's in the works?
        </h2>
        <p className="text-xl text-white/80 mb-16">
          A new ERA in NFT is begins now!
        </p>

        {/* Game Previews */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="group relative bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300">
            <img 
              src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop"
              alt="The Revolver"
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">The Revolver</h3>
              <p className="text-white/70 text-sm mb-4">Classic Russian Roulette with NFT stakes</p>
              <button className="w-full bg-red-500/20 border border-red-500/30 text-white py-2 rounded-lg hover:bg-red-500 transition-all duration-300">
                Coming Soon
              </button>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300">
            <img 
              src="https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&h=300&fit=crop"
              alt="High Stakes"
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">High Stakes</h3>
              <p className="text-white/70 text-sm mb-4">Premium games for serious players</p>
              <button className="w-full bg-red-500/20 border border-red-500/30 text-white py-2 rounded-lg hover:bg-red-500 transition-all duration-300">
                Coming Soon
              </button>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300">
            <img 
              src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop"
              alt="Tournament Mode"
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">Tournament Mode</h3>
              <p className="text-white/70 text-sm mb-4">Compete against other players</p>
              <button className="w-full bg-red-500/20 border border-red-500/30 text-white py-2 rounded-lg hover:bg-red-500 transition-all duration-300">
                Coming Soon
              </button>
            </div>
          </div>
        </div>

        <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-2xl hover:shadow-red-500/50">
          Join Waitlist
        </button>
      </div>
    </section>
  );
}