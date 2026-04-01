export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[rgba(8,10,18,0.75)] backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold)]/60 bg-[var(--color-gold)]/10 text-sm font-semibold tracking-[0.24em] text-[var(--color-gold)] sm:h-11 sm:w-11 sm:tracking-[0.32em]">
              TTA
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-base tracking-[0.12em] text-[var(--color-champagne)] sm:text-lg sm:tracking-[0.16em]">
                TimeTravel Agency
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/50 sm:text-xs sm:tracking-[0.26em]">
                Voyages temporels premium
              </p>
            </div>
          </a>

          <nav className="flex flex-wrap gap-2 text-sm text-white/70 md:items-center md:gap-8">
            <a href="#agency" className="nav-pill">
              Agence
            </a>
            <a href="#destinations" className="nav-pill">
              Destinations
            </a>
            <a href="#details" className="nav-pill">
              Details
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
