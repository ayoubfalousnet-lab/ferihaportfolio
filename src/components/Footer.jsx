import { FaEnvelope, FaLinkedinIn } from "react-icons/fa";
import { profile } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-brand-card/90">
      <div className="section-container flex flex-col items-start justify-between gap-4 py-7 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-600">
          {year} {profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-sky-700 transition hover:bg-sky-100"
          >
            <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-sky-700 transition hover:bg-sky-100"
          >
            <FaEnvelope className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
