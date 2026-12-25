export interface ProjectDocument {
  title: string;
  filename: string;
}

export interface ProjectPreviewImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  company?: string;
  summary: string;
  role: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  detailSections?: { title: string; body: string }[];
  documents?: ProjectDocument[];
  previewImage?: ProjectPreviewImage;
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
    summary: "Turns conversations across Gmail accounts into a daily briefing of tasks, deadlines, and follow-ups, with each suggested action linked to its source email.",
    role: "I defined the product scope and built the workflow end to end, from syncing multiple Gmail accounts and extracting commitments with AI to reviewing actions, scheduling reminders, and creating approved calendar blocks.",
    metrics: [
      { value: "99%", label: "Classification accuracy" },
      { value: "50%", label: "Less manual triage time" },
    ],
    tags: ["AI agents", "Workflow automation"],
    detailSections: [
      {
        title: "The problem",
        body: "Requests, deadlines, and promises get buried across work and personal inboxes. Tracking them by hand means searching old threads, checking who owes the next step, and revisiting the task when a reply changes the deadline.",
      },
      {
        title: "How it works",
        body: "The Unified Inbox brings connected Gmail accounts together while keeping each message’s source account visible. When analysis is enabled, AI uses the conversation to categorize messages and identify requests, owners, and deadlines. The daily briefing surfaces what needs attention, and the Action Center lets users review the source email, edit or dismiss suggestions, and set reminders. Follow-ups track commitments someone else owes.",
      },
      {
        title: "Where users stay in control",
        body: "Gmail access is read-only, and AI analysis is opt-in. Ambiguous deadlines are flagged for review. Reminders work in the app, and users can separately connect Google Calendar to check availability and approve a time block before it is created.",
      },
      {
        title: "How I tested it",
        body: "I built a demo with synthetic mailboxes and a simulated calendar. The AI evaluation uses synthetic threads to check deadline extraction, rescheduling, duplicate actions, and whether the workflow correctly identifies who owes the next step.",
      },
    ],
    appUrl: "https://inbox-assistant-delta.vercel.app/",
    previewImage: {
      src: "/inbox-assistant-preview.png",
      alt: "Inbox Assistant with navigation on the left, the Unified Inbox in the center, and recommended actions on the right",
      width: 6836,
      height: 3808,
    },
    documents: [
      { title: "PR/FAQ", filename: "inbox-assistant-pr-faq.pdf" },
      { title: "Product Roadmap", filename: "inbox-assistant-roadmap.pdf" },
      { title: "PRD", filename: "inbox-assistant-prd.pdf" },
      { title: "AI Evaluations", filename: "inbox-assistant-ai-evals.pdf" },
    ],
  },
  {
    slug: "portfolio-conversational-ai",
    title: "Ask Kesav — Conversational AI",
    summary: "A conversational AI assistant for exploring my professional experience, skills, and project documentation through context-aware questions.",
    role: "Built the RAG-powered portfolio assistant, grounding answers in approved professional and project documentation and linking visitors back to relevant sources.",
    metrics: [],
    tags: ["Generative AI", "RAG", "Conversational AI"],
    detailSections: [
      {
        title: "How it works",
        body: "The assistant uses approved profile, work history, and case study evidence to answer questions about my background and role fit. It distinguishes documented experience from unknown requirements and links to the supporting portfolio sources.",
      },
    ],
  },
  {
    slug: "genesis-expiry-waste-management",
    title: "Genesis Expiry & Waste Management",
    summary: "An inventory operations prototype that shows which stock is at risk of expiring and helps teams decide whether to transfer, return, or use it before it becomes waste.",
    role: "I built an interactive prototype to explore how inventory operators and finance teams could prioritize expiry risk, review recommended actions, and track the value recovered.",
    metrics: [],
    tags: ["Product prototyping", "Inventory operations", "Decision support"],
    appUrl: "https://genesis-expiry-waste-agent.vercel.app/",
    documents: [
      { title: "PR/FAQ", filename: "genesis-pr-faq.pdf" },
      { title: "Product Roadmap", filename: "genesis-roadmap.pdf" },
      { title: "PRD", filename: "genesis-prd.pdf" },
      { title: "Evaluations", filename: "genesis-evaluations.pdf" },
    ],
    previewImage: {
      src: "/genesis-expiry-preview.png",
      alt: "Genesis Expiry Risk Command dashboard with batch filters and a heatmap of inventory value at risk by site and expiry window",
      width: 1440,
      height: 900,
    },
    detailSections: [
      {
        title: "The problem",
        body: "An expiry date tells an inventory team when a batch becomes unusable. To decide what to act on first, teams also need to know how much value is at risk, whether the site can use the stock in time, and whether a transfer or vendor return is still feasible.",
      },
      {
        title: "Prioritizing inventory risk",
        body: "The command center shows value at risk by site and expiry window. Operators can filter by client, region, expiry, and risk level, then inspect individual batches. The dashboard uses sample rankings. A separate scoring utility illustrates how time to expiry, inventory value, expected usage, excess stock, and vendor return windows could inform those rankings.",
      },
      {
        title: "Turning risk into action",
        body: "The action queue lets operators review and approve or reject recommendations. The redistribution planner shows potential transfers between sites so teams can assess feasibility before moving stock. These workflows keep the final decision with the operator.",
      },
      {
        title: "Measuring potential impact",
        body: "The finance view illustrates how teams could track loss avoided and value recovered alongside inventory exposure. The dashboard and figures use sample data to demonstrate the workflow.",
      },
    ],
  },
];

export const categories = ["All", ...new Set(projects.flatMap(({ tags }) => tags))];
