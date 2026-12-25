export interface Experience {
  company: string;
  role: string;
  period: string;
  summary: string;
}

export const experiences: Experience[] = [
  {
    company: "EndoMD Health",
    role: "AI Product Manager Intern",
    period: "Jun 2025 – Aug 2025",
    summary: "Launched an AI-powered patient intake MVP for EHR processing, clinical data extraction, and patient history summarization, achieving 95%+ extraction accuracy and reducing administrative intake processing time by 40%. Embedded AI-generated summaries into physician workflows, expanding daily appointment capacity by 10%.",
  },
  {
    company: "Citigroup",
    role: "Technical Product Manager, Markets Technology",
    period: "Aug 2020 – Jul 2024",
    summary: "Owned the 0-to-1 vision and roadmap for a unified trading platform, reducing p90 post-trade processing time by 20%. Led revenue allocation automation ($500K annual savings), self-service analytics (30% faster time-to-insight), and CI/CD and test automation (2× release frequency, $300K annual savings). Delivered integrated pre-trade deal tracking (80% active trader adoption, 60% fewer manual status inquiries) and real-time regulatory reporting (20% fewer reconciliation errors, no deadline breaches). Prioritized dashboard responsiveness with a sub-2-second load-time target.",
  },
  {
    company: "Citigroup",
    role: "Software Engineer, Markets Technology",
    period: "Aug 2018 – Aug 2020",
    summary: "Led a four-person engineering team to modularize a legacy transaction platform, increasing processing throughput by 20% and reducing annual infrastructure costs by $250K. Containerized settlement services processing 10M+ daily transactions, reducing downtime by 80% and achieving near-zero production outages.",
  },
];
