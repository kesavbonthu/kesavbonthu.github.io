import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import CompanyLogo from "@/components/experience/CompanyLogo";
import ProjectDocuments from "@/components/projects/ProjectDocuments";
import ProjectPreview from "@/components/projects/ProjectPreview";
import { projects } from "@/data/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const { caseStudy } = project;
  const backLink = !project.company
    ? { href: "/#ai-projects", label: "Personal projects" }
    : { href: "/#projects", label: "Case studies" };

  return (
    <article className="portfolio-container case-study">
      <Link href={backLink.href} className="case-back">
        <ArrowLeft size={16} aria-hidden="true" />
        {backLink.label}
      </Link>
      <header>
        <h1 className="section-heading">{project.title}</h1>
        {project.company && <div className="project-company-logo"><CompanyLogo company={project.company} /></div>}
        <p className="work-summary">{project.summary}</p>
        {project.previewImage && <ProjectPreview image={project.previewImage} />}
        {project.documents && <ProjectDocuments documents={project.documents} heading="h2" />}
      </header>
      {project.metrics.length > 0 && (
        <dl className="work-metrics case-metrics">
          {project.metrics.map(({ value, label }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}
      {caseStudy && (
        <section>
          <h2 className="text-xl font-semibold">Customer pain points</h2>
          <p className="work-summary">{caseStudy.pain}</p>
        </section>
      )}
      <section>
        <h2 className="text-xl font-semibold">{caseStudy ? "My role and stakeholders" : "My role"}</h2>
        <p className="work-summary">{project.role}</p>
        {caseStudy && (
          <p className="work-summary"><strong className="font-semibold text-[color:var(--portfolio-ink)]">Stakeholders</strong> · {caseStudy.stakeholders}</p>
        )}
      </section>
      {project.detailSections?.map(({ title, body }) => (
        <section key={title}>
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="work-summary">{body}</p>
        </section>
      ))}
      {caseStudy && (
        <>
          <section>
            <h2 className="text-xl font-semibold">Key decisions and tradeoffs</h2>
            <ul className="mt-3 divide-y divide-[color:var(--portfolio-border)] border-y border-[color:var(--portfolio-border)]">
              {caseStudy.decisions.map(({ title, rationale }) => (
                <li key={title} className="py-3">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="work-summary">{rationale}</p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold">Delivery and validation</h2>
            <p className="work-summary">{caseStudy.rollout}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">Skills leveraged</h2>
            <ul className="work-tags">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </section>
        </>
      )}
      {project.appUrl && (
        <a href={project.appUrl} target="_blank" rel="noopener noreferrer" className="hero-action hero-action-primary">
          Open app <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
