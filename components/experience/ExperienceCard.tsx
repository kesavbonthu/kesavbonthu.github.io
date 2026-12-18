import type { Experience } from "@/data/experience";
import CompanyLogo from "./CompanyLogo";
import ExpandableExperience from "./ExpandableExperience";

export default function ExperienceCard({ exp }: { exp: Experience }) {
  return (
    <ExpandableExperience
      label={`${exp.role} at ${exp.company}`}
      header={
        <>
          <span className="experience-logo" data-wordmark={exp.company === "EndoMD Health"}>
            <CompanyLogo company={exp.company} />
          </span>
          <h3 className="text-xl font-semibold">{exp.role}</h3>
          <p className="experience-period">{exp.period}</p>
        </>
      }
    >
      <p>{exp.summary}</p>
    </ExpandableExperience>
  );
}
