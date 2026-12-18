import { type Project } from "@/data/projects";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CompanyLogo from "@/components/experience/CompanyLogo";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  heading?: "h2" | "h3";
}

export default function ProjectCard({ project, featured = false, heading: Heading = "h3" }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}/`} className={featured ? "work-entry work-entry-featured" : "work-entry"}>
      <div className="work-entry-copy">
        <Heading className="work-entry-title">{project.title}</Heading>
        {project.company && <div className="project-company-logo"><CompanyLogo company={project.company} /></div>}
        <p className="work-summary">{project.summary}</p>
        <ul className="work-tags" aria-label="Topics">
          {project.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
      <div className="work-entry-outcomes">
        {project.metrics.length > 0 && (
          <dl className="work-metrics">
            {project.metrics.slice(0, 3).map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <span className="work-entry-action">Explore case study <ArrowUpRight size={16} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}
