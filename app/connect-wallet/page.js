'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

// Custom SVG Icons for wallets
const MartianIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="currentColor"/>
    <circle cx="8" cy="10" r="1.5" fill="black"/>
    <circle cx="16" cy="10" r="1.5" fill="black"/>
    <path d="M8 14 Q12 18 16 14" stroke="black" strokeWidth="1.5" fill="none"/>
  </svg>
);

const EthosIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="#8B5CF6"/>
    <path d="M8 10 L12 6 L16 10 L12 14 Z" fill="white"/>
  </svg>
);

const SuiIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="#4FC3F7"/>
    <path d="M7 9 Q12 5 17 9 Q12 13 7 9" fill="white"/>
    <circle cx="12" cy="15" r="2" fill="white"/>
  </svg>
);

const SuietIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="white"/>
    <path d="M8 8 L16 8 L16 16 L8 16 Z" fill="black"/>
    <circle cx="12" cy="12" r="2" fill="white"/>
  </svg>
);

const NightyIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="#6366F1"/>
    <path d="M8 12 L12 8 L16 12 L12 16 Z" fill="white"/>
  </svg>
);

const OKXIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="white"/>
    <rect x="6" y="6" width="4" height="4" fill="black"/>
    <rect x="10" y="6" width="4" height="4" fill="black"/>
    <rect x="14" y="6" width="4" height="4" fill="black"/>
    <rect x="6" y="10" width="4" height="4" fill="black"/>
    <rect x="14" y="10" width="4" height="4" fill="black"/>
    <rect x="6" y="14" width="4" height="4" fill="black"/>
    <rect x="10" y="14" width="4" height="4" fill="black"/>
    <rect x="14" y="14" width="4" height="4" fill="black"/>
  </svg>
);

const PhantomIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="#AB9FF2"/>
    <path d="M8 10 Q12 6 16 10 Q12 14 8 10" fill="white"/>
    <circle cx="10" cy="9" r="1" fill="#AB9FF2"/>
    <circle cx="14" cy="9" r="1" fill="#AB9FF2"/>
  </svg>
);

const ArrowLeftIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

export default function ConnectWalletPage() {
  const router = useRouter();
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const wallets = [
    {
      id: 'martian',
      name: 'Martian',
      icon: MartianIcon,
      description: 'Connect using Martian wallet'
    },
    {
      id: 'ethos',
      name: 'Ethos Wallet',
      icon: EthosIcon,
      description: 'Connect using Ethos wallet'
    },
    {
      id: 'sui',
      name: 'Sui Wallet',
      icon: SuiIcon,
      description: 'Connect using Sui wallet'
    },
    {
      id: 'suiet',
      name: 'Suiet',
      icon: SuietIcon,
      description: 'Connect using Suiet wallet'
    },
    {
      id: 'nighty',
      name: 'Nighty',
      icon: NightyIcon,
      description: 'Connect using Nighty wallet'
    },
    {
      id: 'okx',
      name: 'OKX Wallet',
      icon: OKXIcon,
      description: 'Connect using OKX wallet'
    },
    {
      id: 'phantom',
      name: 'Phantom',
      icon: PhantomIcon,
      description: 'Connect using Phantom wallet'
    }
  ];

  const handleWalletConnect = async (wallet) => {
    setSelectedWallet(wallet.id);
    setIsConnecting(true);
    
    // Simulate wallet connection
    setTimeout(() => {
      setIsConnecting(false);
      console.log(`Connecting to ${wallet.name}...`);
      // Here you would implement actual wallet connection logic
      router.push('/'); // Redirect back to home after connection
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="glass-card-3d border-b border-white/10 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="glass-card-3d glass-card-3d-hover p-3 rounded-xl flex items-center gap-2"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
          
          <div className="flex items-center gap-4">
            <button className="glass-card-3d glass-card-3d-hover px-4 py-2 rounded-xl text-sm font-medium">
              Connect Wallet
            </button>
            <div className="flex items-center gap-2">
              <span className="text-white/60">0</span>
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center text-sm font-bold">
                S
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16 max-w-4xl">
        {/* Title Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black mb-6">
            Connect your wallet.
          </h1>
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mb-6"></div>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Connect with one of our available wallet providers or create a new one.
          </p>
        </div>

        {/* Wallet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {wallets.map((wallet) => {
            const IconComponent = wallet.icon;
            const isSelected = selectedWallet === wallet.id;
            const isCurrentlyConnecting = isConnecting && isSelected;
            
            return (
              <button
                key={wallet.id}
                onClick={() => handleWalletConnect(wallet)}
                disabled={isConnecting}
                className={`glass-card-3d glass-card-3d-hover glass-inner-glow p-6 rounded-2xl text-left transition-all duration-300 group ${
                  isSelected ? 'ring-2 ring-blue-500/50' : ''
                } ${isConnecting && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    {isCurrentlyConnecting && (
                      <div className="absolute inset-0 rounded-xl bg-blue-500/20 flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                      {wallet.name}
                    </h3>
                    <p className="text-white/60 text-sm mt-1">
                      {isCurrentlyConnecting ? 'Connecting...' : wallet.description}
                    </p>
                  </div>
                  
                  <div className="text-white/40 group-hover:text-white/60 transition-colors duration-300">
                    →
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Info */}
        <div className="glass-card-3d glass-inner-glow p-8 rounded-3xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Column */}
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                1LS
              </h3>
              <p className="text-white/60 text-sm mb-4">
                The global directory for online and offline poker clubs and rooms. Find your next game or promote your club today!
              </p>
              <div className="flex gap-4">
                <button className="text-white/60 hover:text-white transition-colors">
                  Facebook
                </button>
                <button className="text-white/60 hover:text-white transition-colors">
                  Youtube
                </button>
              </div>
            </div>

            {/* Middle Column */}
            <div className="space-y-6">
              <div>
                <h4 className="font-bold mb-2">Support</h4>
                <p className="text-white/60 text-sm">Contact@1ls.com</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Partnerships</h4>
                <p className="text-white/60 text-sm">Partnerships@1ls.com</p>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <h4 className="font-bold mb-2">$ROCKET</h4>
                <p className="text-white/60 text-sm">How to buy? Buy HERE</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Work with us</h4>
                <p className="text-white/60 text-sm">Jobs@1ls.com</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Legal</h4>
                <p className="text-white/60 text-sm">Terms & Conditions</p>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">© 2025 PokerClubsNearMe.com</p>
            <div className="flex gap-6 text-sm">
              <button className="text-white/60 hover:text-white transition-colors">
                Privacy Policy
              </button>
              <button className="text-white/60 hover:text-white transition-colors">
                Terms of Use
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}