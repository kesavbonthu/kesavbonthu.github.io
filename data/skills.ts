export const resumeSkills = [
  {
    category: "Product Management",
    skills: [
      "Product Strategy", "Roadmapping", "0-to-1 Product Development", "Product Discovery",
      "User Research", "Product Lifecycle Management", "Prioritization & Trade-offs", "Product Analytics",
      "OKRs", "KPIs", "PRDs", "Product Specs", "Cross-Functional Leadership",
      "Stakeholder Management", "Go-to-Market Strategy", "Agile/Scrum",
    ],
  },
  {
    category: "Technical",
    skills: [
      "Generative AI & LLMs", "AI Agents", "Agentic Workflows", "AI Evaluation & Guardrails", "RAG",
      "Python", "SQL", "System Design & Architecture", "API Design & Integrations", "Release Automation",
      "Java", "JavaScript", "React", "GraphQL",
    ],
  },
];

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Product Management",
    icon: "🎯",
    skills: [
      "Product Strategy",
      "Product Roadmap",
      "User Research",
      "Feature Scoping",
      "MVP Definition",
      "PRDs",
      "Prioritization",
      "Adoption Metrics",
      "KPI Definition",
      "A/B Testing",
      "Customer Journey Mapping",
      "Release Management",
    ],
  },
  {
    category: "Program Management",
    icon: "⚙️",
    skills: [
      "Cross-functional Execution",
      "Stakeholder Management",
      "Risk Management",
      "Agile Delivery",
      "Scrum",
      "Program Planning",
      "Dependency Tracking",
      "Executive Communication",
      "Process Improvement",
      "QA Automation Strategy",
      "Delivery Governance",
    ],
  },
  {
    category: "AI / LLM / Agentic AI",
    icon: "🤖",
    skills: [
      "Claude Code",
      "LLM Workflows",
      "RAG",
      "Gemini",
      "AI Evaluations",
      "Prompt Engineering",
      "Agentic Workflows",
      "AI-assisted Automation",
      "Healthcare AI",
      "Workflow Intelligence",
      "n8n",
    ],
  },
  {
    category: "Technical",
    icon: "💻",
    skills: [
      "Java",
      "React",
      "JavaScript",
      "TypeScript",
      "Spring",
      "SQL",
      "Python",
      "GraphQL",
      "Docker",
      "CI/CD",
      "Test Automation",
      "Playwright",
      "API Design",
      "Postman",
    ],
  },
  {
    category: "Data & Analytics",
    icon: "📊",
    skills: [
      "R",
      "Power BI",
      "Tableau",
      "SQL Analytics",
      "Forecasting",
      "Dashboard Design",
      "KPI Tracking",
      "Experimentation",
      "Market Sizing",
      "Competitive Benchmarking",
    ],
  },
  {
    category: "Cloud & Tools",
    icon: "☁️",
    skills: [
      "AWS",
      "Vercel",
      "Supabase",
      "Google Cloud",
      "GitHub",
      "Figma",
      "Next.js",
      "SaaS Platforms",
    ],
  },
  {
    category: "Strategy & GTM",
    icon: "🚀",
    skills: [
      "Go-to-market Strategy",
      "Market Research",
      "Competitive Analysis",
      "Customer Segmentation",
      "Payments Strategy",
      "Sales Enablement",
      "Positioning",
      "Business Case Development",
      "Consulting Communication",
    ],
  },
];

export const signatureStrengths = [
  { label: "AI-enabled workflow design", icon: "🤖" },
  { label: "Enterprise product management", icon: "🏢" },
  { label: "Data-driven decision-making", icon: "📊" },
  { label: "Cross-functional execution", icon: "🔗" },
  { label: "FinTech & healthcare domain expertise", icon: "💡" },
];
