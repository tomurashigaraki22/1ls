'use client';
import { useState } from 'react';

export default function GameSimulation() {
  const [isSimulating, setIsSimulating] = useState(false);

  return (
    <section className="py-12 px-6 bg-black">
      <div className="container mx-auto max-w-7xl">
        {/* Simulation Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-8">
            <div className="text-center">
              <div className="text-white font-semibold mb-1">Shooters Alive</div>
              <div className="text-2xl font-black text-white">142,504,470,140</div>
            </div>
            
            <button 
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-bold transition-colors"
              onClick={() => setIsSimulating(!isSimulating)}
            >
              {isSimulating ? 'Stop Simulation' : 'Start Simulation'}
            </button>
            
            <div className="text-center">
              <div className="text-white font-semibold mb-1">Shooters Eliminated</div>
              <div className="text-2xl font-black text-white">124,504,470,140</div>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex items-center space-x-2 bg-gray-800 rounded-lg px-4 py-2">
            <span className="text-white text-sm">07 SUI - 9.75 SUI</span>
            <button className="text-gray-400 hover:text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="flex items-center space-x-2 bg-gray-800 rounded-lg px-4 py-2">
            <span className="text-white text-sm">Price Low - High</span>
            <button className="text-gray-400 hover:text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="flex items-center space-x-2 bg-gray-800 rounded-lg px-4 py-2">
            <span className="text-white text-sm">Filter</span>
            <button className="text-gray-400 hover:text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          <div className="flex-1">
            <input 
              type="text" 
              placeholder="Search NFT's Collection"
              className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-red-500 focus:outline-none"
            />
          </div>

          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
            Quick Buy
          </button>
        </div>
      </div>
    </section>
  );
}