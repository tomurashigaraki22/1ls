'use client';
import { useState } from 'react';

export default function ProjectShowcase() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const projects = [
    {
      title: "The Meatgrind",
      description: "There's billions of wanna be meat ball news casters, but unfortunately for meat balls, there's only 7 channels.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop"
    },
    {
      title: "Best Dad Ever, Ever!",
      description: "There's billions of self proclaimed best dads, but we all know this is a statistically improbability.",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop"
    },
    {
      title: "The Beans Dream",
      description: "Billions of Mexican Jumping Beans are one mile south of the border, with only one thing on their mind. Mint a Bean - jumpstart the dream!",
      image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&h=300&fit=crop"
    }
  ];

  return (
    <section className="py-20 px-6 bg-black">
      <div className="container mx-auto max-w-6xl text-center">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          What's in the works?
        </h2>
        <p className="text-xl text-white/80 mb-16">
          A new ERA in NFTs begins now!
        </p>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-2xl overflow-hidden border border-gray-700 hover:border-red-500/50 transition-colors">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-white/70 text-sm mb-4 leading-relaxed">{project.description}</p>
                <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <p className="text-white/80 mb-4">Got an idea?</p>
          <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors">
            Launch your own! →
          </button>
        </div>
      </div>
    </section>
  );
}