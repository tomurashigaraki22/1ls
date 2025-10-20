'use client';
import { useState } from 'react';

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How does the NFT Russian Roulette work?",
      answer: "Players stake their NFTs in a game of chance. The smart contract randomly selects outcomes, ensuring fair play. Winners take the pot, while losers forfeit their stakes."
    },
    {
      question: "Are the games provably fair?",
      answer: "Yes, all games use blockchain-based random number generation and smart contracts that can be audited by anyone. Every game result is verifiable on-chain."
    },
    {
      question: "What happens to lost NFTs?",
      answer: "Lost NFTs are distributed among winners or burned according to the game rules. Some rare items may be redistributed in future events or tournaments."
    },
    {
      question: "How do I get started?",
      answer: "Connect your Web3 wallet, browse our marketplace for NFTs, and join a game room. Make sure you understand the risks before playing."
    }
  ];

  return (
    <section className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900"></div>
      
      <div className="relative z-10 container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Frequently Asked
            <br />
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden"
            >
              <button
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                <span className="text-white font-semibold text-lg">{faq.question}</span>
                <svg 
                  className={`w-6 h-6 text-white transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openFAQ === index && (
                <div className="px-6 pb-6">
                  <p className="text-white/80 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}