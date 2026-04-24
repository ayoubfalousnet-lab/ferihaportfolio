import SectionTitle from "./SectionTitle";
import { experiences } from "../data/portfolioData";

function Experience() {
  return (
    <section id="experience" className="section-container mt-12 sm:mt-16">
      <div className="section-card">
        <SectionTitle
          eyebrow="Work Experience"
          title="Clinical and Healthcare Leadership Experience"
        />
        <div className="space-y-6">
          {experiences.map((experience, index) => (
            <article key={`${experience.role}-${experience.date}`} className="relative pl-8">
              <span
                className="absolute left-0 top-2 h-3 w-3 rounded-full bg-sky-600"
                aria-hidden="true"
              />
              {index < experiences.length - 1 ? (
                <span
                  className="absolute left-[5px] top-5 h-[calc(100%-10px)] w-[2px] bg-sky-100"
                  aria-hidden="true"
                />
              ) : null}

              <div className="rounded-xl border border-slate-200 bg-brand-card p-5">
                <h3 className="text-lg font-bold text-slate-900">{experience.role}</h3>
                <p className="mt-1 text-sm font-semibold text-sky-700">
                  {experience.organization}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                  {experience.location} | {experience.date}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
                  {experience.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
