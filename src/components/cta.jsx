export default function CTA({ title, text, email }) {
  return (
    <section id="contact" className="mx-auto max-w-[1152px] px-4 py-16 lg:py-[86px]">
      <div className="relative overflow-hidden rounded-3xl bg-sky px-5 py-14 text-center sm:px-10 lg:py-[72px]">
        {/* Cercles décoratifs */}
        <div className="absolute -top-10 -right-10 size-[120px] rounded-full bg-white/40"></div>
        <div className="absolute -bottom-14 -left-14 size-[166px] rounded-full bg-white/40"></div>

        <div className="relative">
          <p className="text-[11px] font-extrabold tracking-[0.16em] text-forest">
            PRÊT POUR LE PROCHAIN SPRINT ?
          </p>
          <h2 className="mx-auto mt-3 max-w-[540px] text-3xl leading-[1.15] font-bold tracking-[-0.03em] sm:text-[40px]">
            {title}
          </h2>
          <p className="mt-4 text-[13px] text-forest">{text}</p>
          <a
            href={`mailto:${email}`}
            className="mt-6 inline-block rounded-[10px] bg-forest px-6 py-3.5 text-[13px] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Rejoindre la formation
          </a>
        </div>
      </div>
    </section>
  );
}
