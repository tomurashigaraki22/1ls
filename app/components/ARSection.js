export default function ARSection() {
  return (
    <section className="py-20 px-6 bg-black">
      <div className="container mx-auto max-w-6xl text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
          Bring Your New Friends To Life
        </h2>
        
        {/* AR Preview Images */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-2xl overflow-hidden border border-gray-700">
              <img 
                src={`https://images.unsplash.com/photo-${1500000000 + i}?w=400&h=300&fit=crop`}
                alt={`AR Experience ${i}`}
                className="w-full h-64 object-cover"
              />
            </div>
          ))}
        </div>

        <p className="text-white/80 text-lg mb-8">
          Try now in AR using just your mobile browser - no App required!
        </p>

        <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors">
          Launch WebAR →
        </button>
      </div>
    </section>
  );
}