import { ArrowUpRight } from "lucide-react";
import type { ProjectDocument } from "@/data/projects";
import { assetPath } from "@/lib/asset-path";

export default function ProjectDocuments({
  documents,
  heading: Heading,
}: {
  documents: ProjectDocument[];
  heading: "h2" | "h4";
}) {
  return (
    <section className="mt-5 w-full max-w-2xl">
      <Heading className="mb-2 text-base font-semibold">Project documents</Heading>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {documents.map(({ title, filename }) => (
          <li key={filename}>
            <a
              href={assetPath(`/project-downloads/${filename}`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} (PDF, opens in a new tab)`}
              className="flex min-h-11 items-center gap-2 rounded-lg border border-[color:var(--portfolio-border)] px-3 py-2 text-sm font-medium transition-colors hover:bg-[color:var(--portfolio-panel)] focus-visible:outline"
            >
              <span>{title}</span>
              <span className="ml-auto text-xs text-[color:var(--portfolio-muted)]">PDF</span>
              <ArrowUpRight size={15} className="shrink-0 text-[color:var(--portfolio-accent)]" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
