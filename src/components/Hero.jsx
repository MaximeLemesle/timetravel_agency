export function Hero({ featuredDestination, onExploreClick }) {
  return (
    <section id="top" className="px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-8">
        <div className="glass-panel overflow-hidden p-6 sm:p-8 lg:p-10">
          <p className="mb-4 inline-flex max-w-full rounded-full border border-[var(--color-gold)]/35 bg-[var(--color-gold)]/10 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-[var(--color-champagne)] sm:px-4 sm:text-xs sm:tracking-[0.28em]">
            Voyages d'exception a travers les epoques
          </p>

          <h1 className="max-w-3xl font-display text-4xl leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            Entrez dans l'histoire avec le niveau de service d'une maison de voyage privee.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/72 sm:mt-6 sm:text-lg">
            TimeTravel Agency imagine des itineraires temporels sobres, spectaculaires et
            parfaitement encadres, concus pour faire ressentir une epoque sans perdre en clarte
            ni en elegance.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#destinations" className="cta-primary w-full sm:w-auto">
              Explorer les destinations
            </a>
            <button type="button" className="cta-secondary w-full sm:w-auto" onClick={onExploreClick}>
              Voir l'experience phare
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-white/45">Destinations</p>
              <p className="mt-3 font-display text-3xl text-[var(--color-champagne)]">3</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-white/45">Positionnement</p>
              <p className="mt-3 text-base text-white/78">Maison curatoriale de voyage temporel</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.26em] text-white/45">Experience</p>
              <p className="mt-3 text-base text-white/78">Immersive, fluide, hautement accompagnee</p>
            </div>
          </div>
        </div>

        <aside className="overflow-hidden rounded-[2rem] border border-white/10 bg-[rgba(15,18,29,0.88)] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={featuredDestination.image}
              alt={featuredDestination.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[rgba(8,10,18,0.92)] to-transparent" />
          </div>
          <div className="border-t border-white/10 p-5 sm:p-6">
            <p className="text-xs uppercase tracking-[0.26em] text-white/45">Selection du moment</p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <h2 className="font-display text-2xl text-white sm:text-3xl">{featuredDestination.name}</h2>
                <p className="mt-2 text-sm text-white/65">{featuredDestination.shortDescription}</p>
              </div>
              <span className="w-fit rounded-full border border-[var(--color-gold)]/40 px-3 py-2 text-sm text-[var(--color-champagne)]">
                des {featuredDestination.price}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
