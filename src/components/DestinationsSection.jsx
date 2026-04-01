import { DestinationCard } from './DestinationCard';
import { DestinationDetail } from './DestinationDetail';

export function DestinationsSection({ destinations, activeDestination, onSelectDestination }) {
  const handleSelect = (destinationId) => {
    onSelectDestination(destinationId);

    window.requestAnimationFrame(() => {
      document.getElementById('details')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <section id="destinations" className="px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="section-kicker">Destinations</p>
          <h2 className="section-title">Trois voyages signatures, chacun avec son propre langage.</h2>
          <p className="section-copy">
            Une selection volontairement courte pour comparer facilement les ambiances, consulter la
            fiche de chaque destination et orienter le choix en quelques instants.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              isActive={destination.id === activeDestination.id}
              onSelect={handleSelect}
            />
          ))}
        </div>

        <div className="mt-8">
          <DestinationDetail destination={activeDestination} />
        </div>
      </div>
    </section>
  );
}
