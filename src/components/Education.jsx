import { FaGraduationCap } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { education } from "../data/portfolioData";

function Education() {
  return (
    <section id="education" className="section-container mt-12 sm:mt-16">
      <div className="section-card">
        <SectionTitle eyebrow="Education" title="Academic Background" />
        <article className="rounded-xl border border-slate-200 bg-brand-card p-6">
          <h3 className="inline-flex items-center gap-2 text-lg font-bold text-slate-900 sm:text-xl">
            <FaGraduationCap className="h-5 w-5 text-sky-700" aria-hidden="true" />
            {education.degree}
          </h3>
          <p className="mt-2 text-sm font-semibold text-sky-700 sm:text-base">
            {education.university} - {education.year}
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
            {education.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Education;
