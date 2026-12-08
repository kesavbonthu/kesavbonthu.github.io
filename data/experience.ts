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
    summary: "Built AI-powered clinical workflows from concept to launch. Used model evaluation, evaluation design, solution architecture, and user journey mapping to identify pain points across triage, intake, and care operations.",
  },
  {
    company: "Citigroup",
    role: "Product Manager, Markets",
    period: "2023 – 2024",
    summary: "Drove product vision, roadmap, and delivery across teams. Aligned stakeholders and led automation initiatives to improve adoption, sales workflows, reporting visibility, and release efficiency.",
  },
  {
    company: "Citigroup",
    role: "Software Engineer",
    period: "2018 – 2022",
    summary: "Built internal products and platforms that improved the customer experience, streamlined operations, increased reporting accuracy, and helped teams deliver faster.",
  },
];
