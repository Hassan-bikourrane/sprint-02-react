export default function SectionTitle({ kicker, title, text, light }) {
  return (
    <div>
      <p className={`text-xs font-extrabold tracking-[0.2em] uppercase ${light ? "text-sky" : "text-lime-dark"}`}>
        {kicker}
      </p>
      <h2 className={`mt-2 text-3xl leading-tight font-bold tracking-[-0.03em] sm:text-4xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      <p className={`mt-3 max-w-[500px] text-sm leading-7 ${light ? "text-white/80" : "text-soft"}`}>
        {text}
      </p>
    </div>
  );
}
