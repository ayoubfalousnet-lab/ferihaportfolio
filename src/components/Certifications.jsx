import { FaCertificate } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { certifications } from "../data/portfolioData";

function Certifications() {
  return (
    <section className="section-container mt-12 sm:mt-16">
      <div className="section-card">
        <SectionTitle eyebrow="Certifications" title="Licenses and Clinical Training" />
        <div className="grid gap-4 md:grid-cols-3">
          {certifications.map((item) => (
            <article
              key={item.name}
              className="rounded-xl border border-slate-200 bg-brand-card p-5 transition hover:border-sky-300"
            >
              <FaCertificate className="h-5 w-5 text-sky-700" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-bold text-slate-900 sm:text-base">{item.name}</h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">{item.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
