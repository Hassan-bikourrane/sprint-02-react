export default function Header() {
  return (
    <header className="border-b border-forest/10">
      <div className="mx-auto flex h-[74px] max-w-[1152px] items-center justify-between gap-2 px-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-forest font-extrabold text-white">
            N.
          </span>
          <div className="leading-tight">
            <p className="text-[14.5px] font-bold">NAJM / Sprint Hub</p>
            <p className="text-[11px] text-soft">Formation web · G1 &amp; G2</p>
          </div>
        </div>

        <nav className="flex items-center gap-7 text-[13px]">
          {/* Les 3 liens sont cachés sur mobile */}
          <ul className="hidden gap-7 md:flex">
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
          <a
            href="#contact"
            className="rounded-[10px] bg-forest px-[18px] py-2.5 font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            Rejoindre
          </a>
        </nav>
      </div>
    </header>
  );
}
