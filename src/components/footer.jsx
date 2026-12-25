const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-forest/10">
      <div className="mx-auto flex max-w-[1152px] flex-col items-center gap-4 px-4 py-6 text-center text-[11px] md:min-h-20 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-forest text-xs font-extrabold text-white">
            N.
          </span>
          <p className="text-xs font-bold">NAJM / Sprint Hub</p>
        </div>

        <p className="text-soft">© {year} NAJM — Formation web G1 &amp; G2</p>

        <nav aria-label="Liens du pied de page">
          <ul className="flex gap-5 text-soft">
            <li>
              <a href="#programme" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime">
                Programme
              </a>
            </li>
            <li>
              <a href="#projet" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime">
                Projet
              </a>
            </li>
            <li>
              <a href="#contact" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
