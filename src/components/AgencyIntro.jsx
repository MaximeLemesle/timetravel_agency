const highlights = [
  {
    title: 'Collection signature',
    text: 'Trois epoques fortes, choisies pour leur puissance visuelle et leur lecture immediate.',
  },
  {
    title: 'Accompagnement discret',
    text: 'Brief de depart, mediation sur place et recit maitrise a chaque moment cle du voyage.',
  },
  {
    title: 'Execution sobre',
    text: 'Une experience lisible, mobile-first, sans surcharge fonctionnelle ni effet superflu.',
  },
];

export function AgencyIntro() {
  return (
    <section id="agency" className="px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="section-kicker">L'agence</p>
          <h2 className="section-title">Une agence fictive concue comme une maison de voyage d'exception.</h2>
          <p className="section-copy">
            TimeTravel Agency propose des sejours immersifs vers des epoques emblematiques, avec un
            parti pris clair: peu de destinations, beaucoup d'intention, et une presentation digne
            d'une offre premium credible a l'oral.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {highlights.map((highlight) => (
            <article key={highlight.title} className="glass-card p-5">
              <h3 className="font-display text-xl text-[var(--color-champagne)]">{highlight.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/68">{highlight.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
