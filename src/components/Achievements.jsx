import { FaAward } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { achievements } from "../data/portfolioData";

function Achievements() {
  return (
    <section className="section-container mt-12 sm:mt-16">
      <div className="section-card">
        <SectionTitle eyebrow="Achievements" title="Impact and Projects" />
        <div className="grid gap-4 md:grid-cols-3">
          {achievements.map((achievement) => (
            <article
              key={achievement}
              className="rounded-xl border border-slate-200 bg-brand-card p-5"
            >
              <FaAward className="h-5 w-5 text-sky-700" aria-hidden="true" />
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{achievement}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
