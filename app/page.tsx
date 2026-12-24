import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CinematicStack, { ScrollScene } from "@/components/home/CinematicStack";
import HeroSection from "@/components/home/HeroSection";
import ApproachLoop from "@/components/home/ApproachLoop";
import ProfessionalJourney from "@/components/home/ProfessionalJourney";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectDocuments from "@/components/projects/ProjectDocuments";
import ProjectPreview from "@/components/projects/ProjectPreview";
import { caseStudies, projects, type Project } from "@/data/projects";

function Section({ id, label, subtitle, children }: { id: string; label: string; subtitle: string; children: ReactNode }) {
  return (
    <ScrollScene id={id}>
      <section aria-labelledby={`${id}-heading`} className="home-section">
        <div className="portfolio-container">
          <div className="home-section-heading">
            <h2 id={`${id}-heading`}>{label}</h2>
            <p>{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
    </ScrollScene>
  );
}

function CompactProject({ project }: { project: Project }) {
  return (
    <article className="home-independent flex flex-col">
      {project.company && <p className="section-eyebrow">{project.company}</p>}
      <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[color:var(--portfolio-muted)]">{project.summary}</p>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-semibold text-[color:var(--portfolio-accent)]">
        <Link href={`/projects/${project.slug}/`} className="inline-flex items-center gap-2 py-2">Explore case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
        {project.appUrl && <a href={project.appUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} app (opens in a new tab)`} className="inline-flex items-center gap-2 rounded-lg border border-[color:var(--portfolio-border)] px-3 py-2">Open app <ArrowUpRight size={16} aria-hidden="true" /></a>}
      </div>
      {project.documents && <ProjectDocuments documents={project.documents} heading="h4" />}
    </article>
  );
}

export default function Home() {
  const personalProjects = projects.filter((project) => !project.company);

  return (
    <CinematicStack>
      <ScrollScene id="top">
        <HeroSection />
      </ScrollScene>
      <Section id="projects" label="Case studies" subtitle="Platforms, applied AI, and workflow automation.">
        <div className="work-list">
          {caseStudies.map((project, index) => <ProjectCard key={project.slug} project={project} featured={index === 0} />)}
        </div>
      </Section>
      <Section id="about" label="The Product Value Engine" subtitle="Start with the customer. Build for value.">
        <ApproachLoop />
      </Section>
      <Section id="experience" label="My Professional Journey" subtitle="Always building. Always evolving.">
        <ProfessionalJourney />
      </Section>
      <Section id="ai-projects" label="Personal projects" subtitle="Turning ideas into working tools.">
        {personalProjects.map((project) => (
          <div className="independent-list" key={project.slug}>
            <CompactProject project={project} />
            {project.previewImage && <ProjectPreview image={project.previewImage} />}
          </div>
        ))}
      </Section>
    </CinematicStack>
  );
}
