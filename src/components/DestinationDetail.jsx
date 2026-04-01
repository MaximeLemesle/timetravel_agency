export function DestinationDetail({ destination }) {
  return (
    <section
      id="details"
      className="scroll-mt-28 overflow-hidden rounded-[2rem] border border-white/10 bg-[rgba(12,15,24,0.92)] shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
    >
      <div className="grid lg:grid-cols-[1fr_0.95fr]">
        <div className="relative aspect-[4/3] lg:aspect-auto">
          <img src={destination.image} alt={destination.name} className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[rgba(8,10,18,0.86)] to-transparent lg:hidden" />
        </div>

        <div className="p-5 sm:p-8">
          <p className="text-xs uppercase tracking-[0.26em] text-white/45">Fiche destination</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h3 className="font-display text-3xl text-white sm:text-4xl">{destination.name}</h3>
            <span className="rounded-full border border-[var(--color-gold)]/35 px-3 py-2 text-sm text-[var(--color-champagne)]">
              a partir de {destination.price}
            </span>
          </div>

          <p className="mt-5 text-sm leading-7 text-white/72 sm:text-base">{destination.longDescription}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <InfoBlock label="Epoque" value={destination.era} />
            <InfoBlock label="Ambiance" value={destination.mood} />
            <InfoBlock label="Activite emblematique" value={destination.signatureActivity} />
            <InfoBlock label="Profil conseille" value={destination.travelerProfile} />
          </div>

          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-white/45">Moments signature</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/72">
              {destination.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[var(--color-gold)]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.22em] text-white/42">{label}</p>
      <p className="mt-3 text-sm leading-6 text-white/78">{value}</p>
    </div>
  );
}
