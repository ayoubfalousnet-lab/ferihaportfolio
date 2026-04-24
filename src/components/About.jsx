import SectionTitle from "./SectionTitle";
import { aboutSummary } from "../data/portfolioData";

function About() {
  return (
    <section id="about" className="section-container mt-12 sm:mt-16">
      <div className="section-card">
        <SectionTitle
          eyebrow="About Me"
          title="Compassionate, Patient-Centered Nursing Professional"
        />
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{aboutSummary}</p>
      </div>
    </section>
  );
}

export default About;
