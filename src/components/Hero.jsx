import { FaDownload, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { profile } from "../data/portfolioData";

function Hero() {
  return (
    <section id="home" className="section-container pt-10 sm:pt-14">
      <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-brand-card p-6 shadow-soft sm:p-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="section-tag">Nursing Portfolio</p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg font-bold text-sky-700 sm:text-xl">{profile.title}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {profile.tagline}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#experience"
              className="rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              View Experience
            </a>
            <a
              href="#contact"
              className="rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Contact Me
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              <FaDownload className="h-3.5 w-3.5" aria-hidden="true" />
              Download CV
            </a>
          </div>

          <div className="mt-7 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            <p className="inline-flex items-center gap-2">
              <FaMapMarkerAlt className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
              {profile.location}
            </p>
            <p className="inline-flex items-center gap-2">
              <FaPhoneAlt className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
              <a href={`tel:${profile.phone}`} className="hover:text-sky-700">
                {profile.phone}
              </a>
            </p>
            <p className="inline-flex items-center gap-2 sm:col-span-2">
              <FaEnvelope className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
              <a href={`mailto:${profile.email}`} className="hover:text-sky-700">
                {profile.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-sky-100 to-brand-card p-4 shadow-soft">
            <img
              src="/p-picture.jpg"
              alt="Professional profile placeholder"
              className="h-full w-full rounded-2xl object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
