export interface Project {
  slug: string;
  title: string;
  company?: string;
  summary: string;
  role: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  caseStudy?: {
    pain: string;
    stakeholders: string;
    decisions: { title: string; rationale: string }[];
    rollout: string;
  };
  appUrl?: string;
}

export const caseStudies: Project[] = [
  {
    slug: "citi-trading-platform",
    title: "Trading Platform",
    company: "Citigroup",
    summary: "Consolidated revenue management and reporting applications into a shared trading platform across multiple global markets.",
    role: "Drove the 0-to-1 product vision and roadmap as Technical Product Manager for Markets Technology.",
    metrics: [
      { value: "20%", label: "Lower p90 post-trade processing time" },
    ],
    tags: ["Platform strategy", "Roadmapping", "Phased rollout"],
    caseStudy: {
      pain: "Traders switched between standalone apps during time-sensitive workflows. Desk-specific tools duplicated engineering effort and made improvements hard to scale.",
      stakeholders: "Traders and sales teams across global commodities desks, business stakeholders, and the delivery team.",
      decisions: [
        { title: "Integrate into the trading desktop", rationale: "A shared platform reduced context switching and standardized common workflows while preserving essential desk-specific needs." },
        { title: "Start with critical trading journeys", rationale: "Deferring lower-priority legacy features gave the team room to improve responsiveness and meet delivery timelines." },
      ],
      rollout: "Used demos to align desks, piloted core workflows with early adopters, and expanded across multiple global markets. Tracked monthly active users, adoption by desk, and qualitative feedback.",
    },
  },
  {
    slug: "dynamic-revenue-dashboard",
    title: "Self-Service Analytics",
    company: "Citigroup",
    summary: "Turned a reporting tool into a self-service analytics platform with configurable revenue views and historical comparisons.",
    role: "Led customer discovery, prioritized features, and iterated with engineering while balancing user needs and platform scalability.",
    metrics: [
      { value: "30%", label: "Faster time to insight" },
    ],
    tags: ["Product discovery", "Analytics", "Prioritization"],
    caseStudy: {
      pain: "Traders and sales teams relied on engineering extracts and Excel macros, delaying analysis and increasing the chance of reporting errors.",
      stakeholders: "Traders, sales teams, and reporting engineers.",
      decisions: [
        { title: "Build reusable analysis workflows", rationale: "Prioritized configurable filters and historical comparisons that served recurring requests across teams." },
        { title: "Make room for critical specialist needs", rationale: "Included valuable multi-year comparisons while deferring custom requests with limited reuse." },
      ],
      rollout: "Piloted the dashboard with traders and sales teams and used feedback to refine and expand the platform.",
    },
  },
  {
    slug: "endomd-ai-triage",
    title: "AI Patient Intake",
    company: "EndoMD Health",
    summary: "Launched an intake MVP that processes electronic health records, extracts clinical data, and prepares patient histories inside physicians’ workflows.",
    role: "As AI Product Manager Intern, I defined MVP scope and evaluation criteria and embedded AI-generated patient histories into pre-consult chart preparation.",
    metrics: [
      { value: "95%+", label: "Clinical data extraction accuracy" },
      { value: "40%", label: "Less administrative intake processing time" },
      { value: "10%", label: "More daily appointment capacity" },
    ],
    tags: ["Journey mapping", "AI evaluation", "MVP scoping"],
    caseStudy: {
      pain: "Incomplete referrals triggered follow-ups, and physicians had to review lengthy records across fragmented EHR workflows before consultations.",
      stakeholders: "Physicians, intake staff, AI/ML and engineering teams, and startup leadership.",
      decisions: [
        { title: "Focus on post-referral intake", rationale: "EndoMD controlled this part of the journey and could improve it within the MVP timeline." },
        { title: "Pair AI with explicit checks", rationale: "Used AI for extraction and summarization, deterministic rules for required fields, and physician review for the resulting history." },
      ],
      rollout: "Piloted with physicians and iterated on extraction accuracy, referral completeness, summary quality, and administrative processing time.",
    },
  },
  {
    slug: "automated-ci-cd-pipeline",
    title: "Developer Productivity & Engineering Automation",
    company: "Citigroup",
    summary: "Combined CI/CD and browser regression automation to shorten deployments and make it easier for engineering teams to release more frequently.",
    role: "Made faster time to market a platform priority and aligned more than 40 engineering and QA stakeholders on CI/CD and test automation.",
    metrics: [
      { value: "50%", label: "Shorter deployment times" },
      { value: "$300K", label: "Annual savings across both initiatives" },
      { value: "2×", label: "Release frequency" },
    ],
    tags: ["Developer productivity", "CI/CD", "Browser test automation"],
    caseStudy: {
      pain: "Manual deployment handoffs and repeated browser regression checks consumed engineering and QA time and slowed releases.",
      stakeholders: "Developers, QA, and release management.",
      decisions: [
        { title: "Standardize before automating", rationale: "Simplified release handoffs and introduced CI/CD checks so teams could deploy through a repeatable process." },
        { title: "Prioritize browser regression coverage", rationale: "Ranked browser tests by frequency, business criticality, and manual effort. Shared Playwright components let teams reuse coverage across trading workflows." },
      ],
      rollout: "Rolled out release checks and browser tests in phases, assigned ownership, and agreed on rollback plans. Measured deployment time, release frequency, and annual savings across the combined initiative.",
    },
  },
  {
    slug: "revenue-splitting-automation",
    title: "Revenue Automation",
    company: "Citigroup",
    summary: "Automated sales revenue allocation, halving processing effort and generating $500K in annual savings.",
    role: "Owned the product roadmap and weighed flexibility in allocation rules against engineering complexity.",
    metrics: [
      { value: "50%", label: "Less allocation processing effort" },
      { value: "$500K", label: "Annual savings" },
    ],
    tags: ["Workflow automation", "Exception design", "Stakeholder alignment"],
    caseStudy: {
      pain: "Sales, operations, and finance manually entered and reconciled revenue splits across business units, creating errors and rework.",
      stakeholders: "Sales, operations, finance, and engineering.",
      decisions: [
        { title: "Start with repeatable allocation rules", rationale: "Automated high-frequency splits and kept complex exceptions under human review to protect accuracy." },
        { title: "Embed automation in the existing sales flow", rationale: "Reusable rules and validation checks reduced re-entry without introducing a separate workflow." },
      ],
      rollout: "Validated results with business teams and used their feedback to improve exception handling and expand adoption.",
    },
  },
];

export const projects: Project[] = [
  ...caseStudies,
  {
    slug: "ai-inbox-task-list",
    title: "Inbox Assistant",
    summary: "An agentic workflow that categorizes and prioritizes email and automates tasks and reminders.",
    role: "Developed the workflow to streamline everyday inbox management.",
    metrics: [],
    tags: ["AI agents", "Workflow automation"],
    appUrl: "https://inbox-assistant-kesav.kesavb.chatgpt.site/",
  },
];

export const categories = ["All", ...new Set(projects.flatMap(({ tags }) => tags))];
