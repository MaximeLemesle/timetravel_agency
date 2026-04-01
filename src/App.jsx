import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AgencyIntro } from './components/AgencyIntro';
import { DestinationsSection } from './components/DestinationsSection';
import { ChatWidget } from './components/ChatWidget';
import { Footer } from './components/Footer';
import { destinations } from './data/destinations';

function App() {
  const [activeDestinationId, setActiveDestinationId] = useState(destinations[0].id);

  const activeDestination =
    destinations.find((destination) => destination.id === activeDestinationId) ?? destinations[0];

  return (
    <div className="min-h-screen bg-[var(--color-night)] text-white">
      <div className="aurora-bg fixed inset-0 -z-10" aria-hidden="true" />
      <Header />
      <main className="pb-28 sm:pb-32">
        <Hero
          featuredDestination={activeDestination}
          onExploreClick={() => setActiveDestinationId(destinations[0].id)}
        />
        <AgencyIntro />
        <DestinationsSection
          destinations={destinations}
          activeDestination={activeDestination}
          onSelectDestination={setActiveDestinationId}
        />
      </main>
      <Footer />
      <ChatWidget destinations={destinations} />
    </div>
  );
}

export default App;
