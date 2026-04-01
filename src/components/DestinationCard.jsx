export function DestinationCard({ destination, isActive, onSelect }) {
  return (
    <article
      className={`group h-full overflow-hidden rounded-[1.8rem] border transition duration-300 ${
        isActive
          ? 'border-[var(--color-gold)]/70 bg-[rgba(21,24,36,0.96)] shadow-[0_24px_60px_rgba(0,0,0,0.35)]'
          : 'border-white/10 bg-[rgba(18,20,32,0.85)] hover:border-[var(--color-gold)]/40'
      }`}
    >
      <button
        type="button"
        className="flex h-full w-full flex-col text-left"
        onClick={() => onSelect(destination.id)}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={destination.image}
            alt={destination.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[rgba(8,10,18,0.8)] to-transparent" />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">{destination.era}</p>
              <h3 className="mt-2 font-display text-2xl text-white">{destination.name}</h3>
            </div>
            <span className="w-fit rounded-full border border-[var(--color-gold)]/35 bg-[var(--color-gold)]/10 px-3 py-2 text-xs tracking-[0.18em] text-[var(--color-champagne)]">
              {destination.price}
            </span>
          </div>
          <p className="mt-4 text-sm leading-6 text-white/68">{destination.shortDescription}</p>
          <div className="mt-auto pt-6">
            <p className="text-xs uppercase tracking-[0.2em] text-white/38">Profil conseille</p>
            <div className="mt-3 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
              <span className="text-sm text-white/52">{destination.travelerProfile}</span>
              <span className="text-sm font-medium text-[var(--color-champagne)]">
                {isActive ? 'Selectionnee' : 'Decouvrir'}
              </span>
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}
