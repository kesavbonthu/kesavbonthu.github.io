import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import { moreCaseStudies } from "@/data/projects";

export const metadata: Metadata = {
  title: "More projects",
  description: "More case studies in platform modernization, workflow automation, clinical AI, and go-to-market strategy.",
};

export default function MoreProjectsPage() {
  return (
    <div className="portfolio-container py-[clamp(2rem,5vw,4.5rem)]">
      <Link href="/#projects" className="case-back">
        <ArrowLeft size={16} aria-hidden="true" /> Featured case studies
      </Link>
      <h1 className="section-heading mb-6 mt-4">More projects</h1>
      <div className="work-list">
        {moreCaseStudies.map((project) => <ProjectCard key={project.slug} project={project} heading="h2" />)}
      </div>
    </div>
  );
}
