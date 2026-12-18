import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import { caseStudies } from "@/data/projects";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Five case studies in trading platforms, self-service analytics, AI intake, engineering automation, and revenue automation.",
};

export default function CaseStudiesPage() {
  return (
    <div className="portfolio-container py-[clamp(2rem,5vw,4.5rem)]">
      <Link href="/#projects" className="case-back">
        <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
      </Link>
      <h1 className="section-heading mb-6 mt-4">Case studies</h1>
      <div className="work-list">
        {caseStudies.map((project) => <ProjectCard key={project.slug} project={project} heading="h2" />)}
      </div>
    </div>
  );
}
