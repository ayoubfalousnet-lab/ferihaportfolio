import { useState } from "react";
import { FaDownload, FaStethoscope } from "react-icons/fa";
import { navigation, profile } from "../data/portfolioData";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-brand-card/90 backdrop-blur">
      <div className="section-container">
        <div className="flex h-20 items-center justify-between">
          <a href="#home" className="inline-flex items-center gap-2 text-slate-900">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-700">
              <FaStethoscope className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-extrabold uppercase tracking-[0.11em] sm:text-base">
              GreenLeaf
            </span>
          </a>

          <button
            type="button"
            className="inline-flex rounded-lg border border-sky-600 bg-sky-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 md:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
          >
            Menu
          </button>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-600 transition hover:text-sky-700"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              <FaDownload className="h-3.5 w-3.5" aria-hidden="true" />
              Download CV
            </a>
          </nav>
        </div>

        {isMenuOpen ? (
          <nav id="mobile-nav" className="space-y-2 border-t border-slate-200 py-3 md:hidden">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded-md px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.cvPath}
              download
              className="mt-1 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white"
            >
              <FaDownload className="h-3.5 w-3.5" aria-hidden="true" />
              Download CV
            </a>
          </nav>
        ) : null}
      </div>
    </header>
  );
}

export default Navbar;
