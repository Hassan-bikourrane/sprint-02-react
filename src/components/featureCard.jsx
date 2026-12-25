export default function FeatureCard({ number, title, description }) {
  return (
    <article className="rounded-[18px] border border-forest/10 bg-white p-[27px] shadow-sm">
      <div className="flex items-center justify-between">
        <span className="flex size-7 items-center justify-center rounded-lg bg-lime/15 font-mono text-[11px] font-bold text-lime-dark">
          {number}
        </span>
        <span className="flex size-9 items-center justify-center rounded-[10px] border border-forest/10 bg-paper text-forest">
          {/* Une petite icône différente selon le numéro de la carte */}
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]">
            {number === "01" && <path d="M6 3h13v18H6a2 2 0 0 1 0-4h13M6 3a2 2 0 0 0-2 2v14" />}
            {number === "02" && <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />}
            {number === "03" && <path d="M21 11v1a9 9 0 1 1-5-8M8 11l4 4 9-10" />}
          </svg>
        </span>
      </div>

      <h3 className="mt-7 text-[17px] font-bold">{title}</h3>
      <p className="mt-2.5 text-[12.5px] leading-[1.85] text-soft">{description}</p>
    </article>
  );
}
