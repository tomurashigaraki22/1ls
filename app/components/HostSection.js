export default function HostSection() {
  return (
    <section className="py-20 px-6 bg-black">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Host Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-3xl p-8 border border-gray-700">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=face"
                alt="Kim Moon Soon & Rocket"
                className="w-full h-96 object-cover rounded-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="text-red-500 font-semibold mb-4">Meet the Host</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Meet Kim Moon Soon & Rocket
            </h2>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              1LS is an simulated NFT game where billions of bankrupt meme coin 
              addicts, get one last shot at riches. Created by Kim Moon Soon, self-
              proclaimed Supreme Leader of Meme Coins, and his radioactive dog 
              Rocket. 1LS invites degens to join the largest game of Russian roulette 
              ever. Where each survivor is promised piles of cash, Lambos and a life 
              time supply of chicken wings.
            </p>
            
            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors">
              Learn more
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}