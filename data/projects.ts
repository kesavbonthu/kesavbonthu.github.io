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

export const projects: Project[] = [
  {
    slug: "citi-trading-platform",
    title: "Unified Commodities Trading Platform",
    company: "Citigroup",
    summary: "Unified fragmented trading tools into a desktop platform supporting over $1B in revenue.",
    role: "Owned the 0-to-1 product vision and roadmap and led a six-person cross-functional team from discovery through launch.",
    metrics: [
      { value: "20%", label: "Lower p90 trade booking time" },
      { value: "80%", label: "Adoption within three months" },
      { value: "110+", label: "Monthly active users within three months" },
    ],
    tags: ["Platform strategy", "Roadmapping", "Phased rollout"],
    caseStudy: {
      pain: "Traders switched between standalone apps during time-sensitive workflows. Desk-specific tools duplicated engineering effort and made improvements hard to scale.",
      stakeholders: "Traders and sales teams across six global commodities desks, business stakeholders, and the delivery team.",
      decisions: [
        { title: "Integrate into the trading desktop", rationale: "A shared platform reduced context switching and standardized common workflows while preserving essential desk-specific needs." },
        { title: "Start with critical trading journeys", rationale: "Deferring lower-priority legacy features gave the team room to improve responsiveness and meet delivery timelines." },
      ],
      rollout: "Used demos to align desks, piloted core workflows with early adopters, and expanded across four global markets. Tracked monthly active users, adoption by desk, and qualitative feedback.",
    },
  },
  {
    slug: "endomd-ai-triage",
    title: "AI-Assisted Patient Intake",
    company: "EndoMD Health",
    summary: "Built an intake MVP that checks referrals, extracts clinical data, and prepares patient histories for physicians.",
    role: "Mapped the post-referral journey, wrote the PRD, and defined MVP scope, roadmap, and evaluation criteria.",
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
      rollout: "Piloted with physicians and iterated on extraction accuracy, referral completeness, summary quality, and processing time. Launched the MVP 20% ahead of schedule.",
    },
  },
  {
    slug: "automated-ci-cd-pipeline",
    title: "Faster Releases with CI/CD",
    company: "Citigroup",
    summary: "Standardized and automated release workflows so teams could deploy twice as often.",
    role: "Built the case for automation, aligned engineering and release teams, and led phased delivery.",
    metrics: [
      { value: "50%", label: "Shorter deployment times" },
      { value: "1,000+", label: "Developer hours saved" },
      { value: "2×", label: "Release frequency" },
    ],
    tags: ["Developer platforms", "CI/CD", "Change management"],
    caseStudy: {
      pain: "Manual builds, validations, and deployment handoffs consumed developer time and made releases slow and error-prone.",
      stakeholders: "Developers, QA, and release management.",
      decisions: [
        { title: "Standardize before automating", rationale: "Documented and simplified the release process so automation would reproduce a dependable workflow." },
        { title: "Invest up front and transition in phases", rationale: "Accepted a near-term engineering cost to reclaim recurring capacity. Quality gates and rollback plans reduced cutover risk." },
      ],
      rollout: "Added checks and clearer failure messages incrementally. Defined ownership, rollback, and support expectations with the teams responsible for releases.",
    },
  },
  {
    slug: "dynamic-revenue-dashboard",
    title: "Self-Service Revenue Analytics",
    company: "Citigroup",
    summary: "Gave traders and sales teams configurable revenue views and historical comparisons without recurring data requests.",
    role: "Led discovery and prioritization, then shaped and iterated on reporting views with engineering.",
    metrics: [
      { value: "30%", label: "Faster time to insight" },
      { value: "64%", label: "Daily active usage" },
    ],
    tags: ["Product discovery", "Analytics", "Prioritization"],
    caseStudy: {
      pain: "Traders and sales teams relied on engineering extracts and Excel macros, delaying analysis and increasing the chance of reporting errors.",
      stakeholders: "Traders, sales teams, and reporting engineers.",
      decisions: [
        { title: "Build reusable analysis workflows", rationale: "Prioritized configurable filters and historical comparisons that served recurring requests across teams." },
        { title: "Make room for critical specialist needs", rationale: "Included valuable multi-year comparisons while deferring custom requests with limited reuse." },
      ],
      rollout: "Piloted the dashboard with stakeholders and expanded it based on feedback. More than 90 of 140 users used it daily.",
    },
  },
  {
    slug: "microsoft-unified-gtm",
    title: "Scaling Sales Enablement for Microsoft Unified",
    company: "Microsoft Unified",
    summary: "Designed a go-to-market operating model that matched seller enablement effort to each offering’s business value.",
    role: "As an MBA consultant, led stakeholder discovery, analyzed the asset portfolio, and built a working scoring prototype. Adapted the recommendations when the client expanded the scope to include managed services.",
    metrics: [
      { value: "1,000+", label: "Sales assets analyzed" },
      { value: "150+", label: "SKUs reviewed" },
      { value: "14 weeks", label: "Proposed rollout plan" },
    ],
    tags: ["Go-to-market strategy", "Portfolio analysis", "Operating model design"],
    caseStudy: {
      pain: "About 6% of offerings accounted for 80% of revenue, yet sales content lacked consistent investment criteria. Unclear ownership and limited seller feedback made handoffs and measurement difficult.",
      stakeholders: "Market Development, Offerings, managed-services delivery teams, and sellers.",
      decisions: [
        { title: "Size the Sales Bill of Materials by offering", rationale: "Used revenue potential, launch scope, and customer value to score offerings and define Small, Medium, and Large content packages." },
        { title: "Keep strategic ownership within Microsoft", rationale: "Recommended in-house intake, scoring, and approvals, with managed services handling creation, updates, and publishing." },
      ],
      rollout: "Delivered the sizing prototype and proposed a pilot with 4-, 6-, and 8-week turnaround targets, operational tracking, and structured seller feedback before scaling.",
    },
  },
  {
    slug: "endomd-referral-triage",
    title: "Clinician-Led AI Referral Triage",
    company: "EndoMD Health",
    summary: "Refined an AI triage MVP to surface the information physicians need to assess pediatric endocrinology referrals.",
    role: "Reviewed historical referrals, model failures, and physician feedback to define a useful MVP within limited engineering and clinical-review capacity.",
    metrics: [],
    tags: ["AI product strategy", "Evaluation design", "Clinical guardrails"],
    caseStudy: {
      pain: "Generic AI summaries were hard to scan and sometimes missed important signals, making it difficult for physicians to trust the outputs.",
      stakeholders: "Pediatric endocrinologists and the AI and engineering team.",
      decisions: [
        { title: "Surface structured evidence", rationale: "Focused the MVP on urgency indicators and explicit reasoning fields so clinicians could find and check the relevant evidence quickly." },
        { title: "Keep physicians in charge of triage", rationale: "Prioritized clinician validation, corrections, and overrides to preserve accountability within a narrower MVP." },
      ],
      rollout: "Made high-consequence omissions and misleading recommendations the focus of model evaluation. Physicians retained responsibility for final clinical decisions.",
    },
  },
  {
    slug: "testing-automation",
    title: "Automated Browser Regression Testing",
    company: "Citigroup",
    summary: "Cut repetitive regression work with a reusable Playwright framework for business-critical trading workflows.",
    role: "Led test prioritization and aligned more than 40 QA and engineering stakeholders on coverage and ownership.",
    metrics: [
      { value: "40%", label: "Less manual testing effort" },
    ],
    tags: ["Platform adoption", "Test strategy", "Workflow automation"],
    caseStudy: {
      pain: "Repeated manual regression checks slowed releases and consumed QA capacity while leaving critical workflows with inconsistent coverage.",
      stakeholders: "QA testers and developers supporting global commodities applications.",
      decisions: [
        { title: "Automate the most valuable scenarios first", rationale: "Ranked candidates by frequency, business criticality, manual effort, and automation feasibility to justify the upfront investment." },
        { title: "Invest in shared test infrastructure", rationale: "Standardized test data and components and assigned ownership to manage false positives and ongoing maintenance." },
      ],
      rollout: "Used manual effort, execution reliability, and regression coverage to guide expansion. The framework let teams scale testing without proportional QA headcount growth.",
    },
  },
  {
    slug: "revenue-splitting-automation",
    title: "Automated Revenue Allocation",
    company: "Citigroup",
    summary: "Automated recurring revenue splits within existing sales workflows, generating approximately $500K in annual savings.",
    role: "Mapped allocation rules and exceptions with business and engineering teams and led prioritization and validation.",
    metrics: [
      { value: "≈40%", label: "Less manual allocation effort" },
      { value: "2×", label: "Feature utilization" },
      { value: "≈$500K", label: "Annual cost savings" },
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
  {
    slug: "deal-visibility",
    title: "Pre-Trade Deal Visibility",
    company: "Citigroup",
    summary: "Connected sales intake to trading desks so users could track deal status before booking.",
    role: "Built the upstream pipeline and helped turn a broad automation proposal into a focused deal visibility MVP.",
    metrics: [
      { value: "80%", label: "Active trader adoption" },
      { value: "60%", label: "Fewer pre-trade status inquiries" },
    ],
    tags: ["Workflow discovery", "MVP scoping", "Data pipelines"],
    caseStudy: {
      pain: "Deals moved through several manual handoffs. Sales and trading teams lacked a shared view of deal status and had to chase updates.",
      stakeholders: "Sales, traders, operations, engineering, and business owners.",
      decisions: [
        { title: "Make status visibility a core requirement", rationale: "Seller feedback showed that knowing where a deal stood mattered alongside processing speed." },
        { title: "Limit the MVP to repeatable deals", rationale: "Covered high-volume paths and retained manual exception review to demonstrate value within engineering capacity." },
      ],
      rollout: "Presented the narrower scope and measurable business case to win support. Tracked trader adoption and follow-up inquiries after launch.",
    },
  },
  {
    slug: "intraday-deal-submission",
    title: "Real-Time Intraday Deal Submission",
    company: "Citigroup",
    summary: "Moved high-volume intraday deal types to real-time submission while improving compliance reporting accuracy.",
    role: "Turned sales feedback into release scope and worked with engineering and business partners on validation, milestones, and ownership.",
    metrics: [{ value: "20%", label: "Fewer compliance reporting reconciliation errors" }],
    tags: ["Workflow discovery", "Risk management", "Rollout planning"],
    caseStudy: {
      pain: "Batch submissions delayed deal visibility, drove manual follow-ups, and increased downstream reconciliation risk.",
      stakeholders: "Sales, engineering, business partners, and downstream reporting teams.",
      decisions: [
        { title: "Start with high-volume, repeatable deals", rationale: "Concentrated the benefits of real-time processing on workflows where delay hurt users most and kept edge cases outside the first release." },
        { title: "Ship validation alongside speed", rationale: "Defined validation and exception handling up front to address concerns about downstream data quality." },
      ],
      rollout: "Removed batch delays for the prioritized deal types and monitored utilization and downstream data quality after release.",
    },
  },
  {
    slug: "graphql-query-optimization",
    title: "Faster, More Reliable GraphQL Queries",
    company: "Citigroup",
    summary: "Made revenue and deal data faster and more reliable by fixing the query patterns behind the slowdown.",
    role: "Used operational data to diagnose the bottleneck, challenge proposed fixes, and prioritize changes with engineering.",
    metrics: [
      { value: "≈90%", label: "Lower query time" },
      { value: "≈10%", label: "Fewer data inaccuracies" },
      { value: "≈$150K", label: "Annual savings" },
    ],
    tags: ["Root-cause analysis", "GraphQL", "Performance measurement"],
    caseStudy: {
      pain: "As adoption grew, slow queries and inconsistent results made it harder for trading users to rely on revenue and deal data.",
      stakeholders: "Trading users and engineers responsible for data access and performance.",
      decisions: [
        { title: "Fix the query layer first", rationale: "Logs showed that a few query patterns drove much of the slowdown. Simplifying resolvers and removing duplicate calls addressed the cause before adding compute or caching." },
        { title: "Prioritize high-impact queries", rationale: "Focused on the workflows users relied on for decisions and strengthened their data-mapping checks." },
      ],
      rollout: "Validated both response times and data quality on prioritized queries using logs, timeout frequency, and accuracy checks.",
    },
  },
  {
    slug: "transaction-platform-modernization",
    title: "Modernizing a Legacy Transaction Platform",
    company: "Citigroup",
    summary: "Modularized a tightly coupled platform and protected transaction reliability through a phased release.",
    role: "Led a four-person engineering team, surfaced undocumented dependencies found in testing, and reset the release plan with stakeholders.",
    metrics: [
      { value: "≈20%", label: "Higher processing throughput" },
      { value: "≈$250K", label: "Annual infrastructure savings" },
    ],
    tags: ["Platform modernization", "Dependency mapping", "Delivery risk"],
    caseStudy: {
      pain: "A tightly coupled transaction platform was costly to scale. Hidden downstream integrations surfaced in testing and put the full-scope deadline at risk.",
      stakeholders: "The engineering team and owners of downstream integrations.",
      decisions: [
        { title: "Phase the release by operational risk", rationale: "Weighed extending the timeline, keeping the full scope with higher risk, and shipping a smaller first release. Recommended delivering the highest-value core services first." },
        { title: "Assign ownership by service", rationale: "Reset milestones, assigned service owners, and increased technical check-ins for dependencies and risk." },
      ],
      rollout: "Delivered the core redesign and deferred higher-risk modules to later phases.",
    },
  },
  {
    slug: "fx-service-containerization",
    title: "More Resilient FX Services",
    company: "Citigroup",
    summary: "Containerized high-impact FX services so they could scale independently while protecting availability.",
    role: "Proposed service-level scaling and partnered with infrastructure specialists to assess dependencies, workloads, and deployment risk.",
    metrics: [{ value: "≈80%", label: "Less downtime" }],
    tags: ["Cloud modernization", "Service architecture", "Rollout planning"],
    caseStudy: {
      pain: "Scaling individual FX services meant expanding shared infrastructure, increasing costs and operational risk for time-sensitive trading.",
      stakeholders: "Infrastructure specialists, service engineers, and trading and operations users.",
      decisions: [
        { title: "Scale at the service level", rationale: "Containerized the most important services to scale capacity where demand required it." },
        { title: "Sequence the production rollout", rationale: "Tested dependencies and service behavior before production and prepared rollback plans to protect availability." },
      ],
      rollout: "Monitored each production release before expanding the migration to additional services.",
    },
  },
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

export const featuredCaseStudySlugs = new Set([
  "citi-trading-platform",
  "endomd-ai-triage",
  "automated-ci-cd-pipeline",
  "dynamic-revenue-dashboard",
  "testing-automation",
]);

export const featuredCaseStudies = projects.filter(({ slug }) => featuredCaseStudySlugs.has(slug));
export const moreCaseStudies = projects.filter(({ caseStudy, slug }) => caseStudy && !featuredCaseStudySlugs.has(slug));
export const categories = ["All", ...new Set(projects.flatMap(({ tags }) => tags))];
