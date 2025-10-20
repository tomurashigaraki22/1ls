export default function NewsletterSection() {
  return (
    <section className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
      
      <div className="relative z-10 container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
          Bring Your Next Friends To Life
        </h2>
        
        {/* Newsletter Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-gray-800/50 to-black/50 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop"
              alt="Newsletter 1"
              className="w-full h-32 object-cover rounded-lg mb-4"
            />
            <h3 className="text-white font-bold mb-2">Weekly Updates</h3>
            <p className="text-white/70 text-sm">Get the latest news and updates</p>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-black/50 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=200&fit=crop"
              alt="Newsletter 2"
              className="w-full h-32 object-cover rounded-lg mb-4"
            />
            <h3 className="text-white font-bold mb-2">Exclusive Drops</h3>
            <p className="text-white/70 text-sm">Be first to know about new NFTs</p>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-black/50 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop"
              alt="Newsletter 3"
              className="w-full h-32 object-cover rounded-lg mb-4"
            />
            <h3 className="text-white font-bold mb-2">Game Tips</h3>
            <p className="text-white/70 text-sm">Strategies from pro players</p>
          </div>
        </div>

        <p className="text-white/80 mb-8">
          Stay updated with our latest developments and exclusive content
        </p>

        <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-2xl hover:shadow-red-500/50">
          Subscribe Now
        </button>
      </div>
    </section>
  );
}