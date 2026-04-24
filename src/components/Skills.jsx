import {
  FaBookMedical,
  FaHeartbeat,
  FaHospitalUser,
  FaNotesMedical,
  FaPeopleCarry,
  FaPills,
  FaProcedures,
  FaUserNurse,
} from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { skills } from "../data/portfolioData";

const iconMap = {
  "Patient Care & Monitoring": FaHospitalUser,
  "Medication Administration": FaPills,
  "Vital Signs Assessment": FaHeartbeat,
  "Wound Care & Infection Control": FaProcedures,
  "Emergency Response": FaBookMedical,
  "Electronic Health Records (EHR)": FaNotesMedical,
  "Communication & Patient Education": FaUserNurse,
  "Team Collaboration": FaPeopleCarry,
};

function Skills() {
  return (
    <section id="skills" className="section-container mt-12 sm:mt-16">
      <div className="section-card">
        <SectionTitle eyebrow="Skills" title="Clinical Competencies" />
        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((skill) => {
            const Icon = iconMap[skill.name] ?? FaUserNurse;
            return (
              <article
                key={skill.name}
                className="rounded-xl border border-slate-200 bg-brand-card p-4"
                aria-label={`${skill.name} proficiency ${skill.level}%`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 sm:text-base">
                    <Icon className="h-4 w-4 text-sky-700" aria-hidden="true" />
                    {skill.name}
                  </p>
                  <span className="text-xs font-bold text-sky-700">{skill.level}%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-sky-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-sky-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
