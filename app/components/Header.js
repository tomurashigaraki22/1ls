'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();

  return (
    <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-red-500 font-black text-2xl">1LS</span>
          </div>

          {/* Right side info */}
          <div className="flex items-center space-x-6">
            <div className="text-white/80 text-sm">
              Wallet 0x0c7f91bod just spawned 13,092,521 Shooters
            </div>
            
            {/* Connect Wallet Button */}
            <button 
              onClick={() => router.push('/connect-wallet')}
              className="flex items-center space-x-2 glass-card-3d glass-card-3d-hover text-white px-4 py-2 rounded-lg transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6z"/>
              </svg>
              <span>Connect Wallet</span>
            </button>

            {/* Cart */}
            <div className="flex items-center space-x-2 text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v5a2 2 0 01-2 2H9a2 2 0 01-2-2v-5m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              <span>0</span>
            </div>

            {/* Profile */}
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}