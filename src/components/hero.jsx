export default function Hero() {
  return (
    <section className="mx-auto grid max-w-[1152px] items-center gap-11 px-4 pt-14 pb-[72px] lg:grid-cols-[1fr_396px] lg:pt-[82px] lg:pb-[90px]">
      <div>
        <p className="text-xs font-extrabold tracking-[0.18em] text-forest">
          FORMATION WEB · 2026–2027
        </p>

        <h1 className="mt-5 text-[42px] leading-[1.08] font-bold tracking-[-0.035em] sm:text-6xl lg:text-[62px] xl:text-[70px]">
          Une semaine.
          <br />
          Un sprint. Un projet.
        </h1>

        <p className="mt-5 max-w-[520px] text-base leading-[1.7] text-soft lg:leading-[1.85]">
          Apprenez en construisant. Chaque semaine, un nouveau défi pour passer
          du JavaScript à une application React complète.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#programme"
            className="rounded-[10px] border border-forest bg-forest px-5 py-3 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            Découvrir le programme
          </a>
          <a
            href="#projet"
            className="rounded-[10px] border border-forest/20 px-5 py-3 text-sm font-bold text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            Voir le projet React
          </a>
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-soft">
          <span className="size-2 shrink-0 rounded-full bg-lime ring-4 ring-lime/15"></span>
          Prochain sprint : React Fundamentals · 21 décembre 2026
        </p>
      </div>

      {/* Carte des statistiques */}
      <aside className="relative overflow-hidden rounded-3xl bg-forest p-[22px] text-white shadow-2xl shadow-forest/20 sm:p-[30px]">
        {/* Cercle décoratif en haut à droite */}
        <div className="absolute -top-28.75 -right-28.75 size-57.5 rounded-full bg-white/10"></div>

        <div className="relative">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold tracking-[0.12em] text-white/80">
              LE PROGRAMME EN CHIFFRES
            </p>
            <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold">
              G1 &amp; G2
            </span>
          </div>

          <ul className="mt-7 grid grid-cols-3 gap-3">
            <li className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 sm:py-4">
              <p className="text-[32px] leading-none font-bold">7</p>
              <p className="mt-2 text-[11px] text-white/80">sprints</p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 sm:py-4">
              <p className="text-[32px] leading-none font-bold">5</p>
              <p className="mt-2 text-[11px] text-white/80">jours / sprint</p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 sm:py-4">
              <p className="text-[32px] leading-none font-bold">2</p>
              <p className="mt-2 text-[11px] text-white/80">groupes</p>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-5 text-[11.5px]">
            <p className="text-white/80">Projet du sprint 02</p>
            <p className="font-bold">Landing page React</p>
          </div>
        </div>
      </aside>
    </section>
  );
}
