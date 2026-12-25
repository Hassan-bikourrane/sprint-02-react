import SectionTitle from "./sectionTitle";

const points = ["Vite + React", "JSX & props", "CSS responsive", "Livraison GitHub"];

export default function Project() {
  return (
    <section id="projet" className="bg-forest py-[72px] text-white lg:py-[88px]">
      <div className="mx-auto grid max-w-[1152px] items-center gap-10 px-4 lg:grid-cols-[minmax(0,1fr)_504px] lg:gap-16">
        <div>
          <SectionTitle
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            text="Composez une page responsive à partir de composants réutilisables : Header, Hero, FeatureCard, CTA et Footer."
            light
          />

          <ul className="mt-6 grid gap-3 text-xs sm:grid-cols-2">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span aria-hidden="true" className="flex size-4 items-center justify-center rounded-full bg-sky/20 text-[10px] font-bold text-sky">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Aperçu de code (décoratif) */}
        <div className="min-w-0 rounded-[18px] border border-white/10 bg-black/20 p-5 shadow-2xl shadow-black/20">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <p className="text-[11px] font-bold text-white/70">APP.JSX</p>
            <div aria-hidden="true" className="flex gap-1.5">
              <span className="size-2 rounded-full bg-lime"></span>
              <span className="size-2 rounded-full bg-sky"></span>
              <span className="size-2 rounded-full bg-white/20"></span>
            </div>
          </div>

          <pre className="mt-4 font-mono text-xs leading-[26px] whitespace-pre-wrap text-sky">
            <code>
              <span className="text-white/50">{"<!-- Une page, des composants -->"}</span>
              {`
<Header />
<main>
  <Hero />
  <Program />
  <Project />
  <CTA />
</main>
<Footer />`}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
