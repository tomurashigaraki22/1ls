import Header from './components/Header';
import HeroSection from './components/HeroSection';
import GameSimulation from './components/GameSimulation';
import CharacterGrid from './components/CharacterGrid';
import MarketplaceSection from './components/MarketplaceSection';
import ActivityFeed from './components/ActivityFeed';
import HostSection from './components/HostSection';
import ProjectShowcase from './components/ProjectShowcase';
import ARSection from './components/ARSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <GameSimulation />
      <CharacterGrid />
      <MarketplaceSection />
      <ActivityFeed />
      <HostSection />
      <ProjectShowcase />
      <ARSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
