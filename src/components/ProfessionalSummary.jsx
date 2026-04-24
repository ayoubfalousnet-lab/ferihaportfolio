import { FaCheckCircle } from "react-icons/fa";
import { professionalSummaryPoints } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

function ProfessionalSummary() {
  return (
    <section className="section-container mt-12 sm:mt-16">
      <div className="section-card">
        <SectionTitle
          eyebrow="Professional Summary"
          title="Core Clinical and Professional Strengths"
        />
        <ul className="space-y-4">
          {professionalSummaryPoints.map((item) => (
            <li key={item} className="flex gap-3">
              <FaCheckCircle className="mt-0.5 h-5 w-5 flex-none text-sky-700" aria-hidden="true" />
              <span className="text-sm leading-relaxed text-slate-700 sm:text-base">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default ProfessionalSummary;
