/**
 * Single source of truth for all site copy.
 * Mirrors "Murari_K_Portfolio_Content_Master_v1.docx". Edit here, never inside components.
 * Rules from the master: no employer or customer names, no tenure, no sales language.
 */

export const profile = {
  name: 'Murari K',
  title: 'Technology & AI Transformation Leader',
  tagline: 'From enterprise data to intelligent solutions',
  experience: '20+ years',
  heroText:
    '20+ years shaping enterprise BI, Business Analysis and Data Visualization—now extending that foundation through Generative AI, Agentic AI and intelligent automation.',
  identityLine: ['Business Intelligence', 'Business Analysis', 'Data Visualization', 'Enterprise AI'],
  positioning:
    'I bring together two decades of enterprise Business Intelligence with hands-on engineering across Generative AI, Agentic AI and intelligent automation. I turn complex business needs and data environments into governed, usable solutions that support better decisions and practical outcomes.',
  differentiator:
    'The strength is the combination: understanding how enterprise data, reporting, business processes and governance work in real environments, while also being able to design and build modern AI-enabled applications and multi-agent workflows.',
  bio: [
    'I am a Technology & AI Transformation Leader with 20+ years of experience across Business Intelligence, Business Analysis, Data Visualization and enterprise analytics. I have architected and modernized reporting platforms, translated complex business requirements into governed data models and decision-ready dashboards, and led enterprise-scale BI delivery.',
    'I also design and build Generative AI, Agentic AI, RAG and automation solutions—bringing together business context, architecture and hands-on engineering.',
  ],
  extended: [
    'My career has been built around making business information more useful, reliable and accessible. I have worked across Mining, Life Sciences, Retail/FMCG and Banking & Financial Services, partnering with business and technology stakeholders to understand operational challenges, shape requirements and deliver analytical solutions.',
    'My core experience includes enterprise BI architecture, semantic modelling, advanced DAX, data integration, visualization design, platform migration, performance engineering, security, governance and release practices. I have worked with Power BI, Microsoft Fabric, Tableau, TIBCO Spotfire and SAP BusinessObjects, and with data platforms including Snowflake, Oracle, SQL Server and Azure SQL.',
    'Alongside this foundation, I actively design and build AI-enabled systems using Azure OpenAI, RAG, vector databases, knowledge graphs and multi-agent orchestration. I focus on practical architecture, controlled outputs, traceability and human review—not AI for its own sake.',
  ],
  industries: ['Mining', 'Life Sciences', 'Retail / FMCG', 'Banking & Financial Services'],
};

/** Set `email` to a string to show it publicly. Leave null to hide it. */
export const links = {
  linkedin: 'https://www.linkedin.com/in/murari-konduru-04b89743',
  github: 'https://github.com/ksmurari1',
  email: null as string | null,
};

export const nav = [
  { id: 'overview', label: 'Overview' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'impact', label: 'Enterprise Impact' },
  { id: 'work', label: 'Selected Work' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'about', label: 'About' },
  { id: 'connect', label: 'Connect' },
];

export type Metric = {
  value: string;
  count?: number; // animate from 0 when provided
  prefix?: string;
  suffix?: string;
  label: string;
  note: string;
};

/** Metrics are NOT additive. Each keeps its own context (master, section 05). */
export const metrics: Metric[] = [
  { value: '20+', count: 20, suffix: '+', label: 'Years of experience', note: 'Business Intelligence, analytics and data visualization' },
  { value: '50+', count: 50, suffix: '+', label: 'Reports migrated', note: 'Legacy BI modernization into Power BI' },
  { value: '100+', count: 100, suffix: '+', label: 'Dashboards designed and modernized', note: 'Across enterprise analytical environments' },
  { value: '~2,000', count: 2000, prefix: '~', label: 'Reports rationalized', note: 'Within a single enterprise reporting estate' },
  { value: '~286 / ~5,700', label: 'Workspaces / reports governed', note: 'Enterprise access and governance programme' },
  { value: '30–50%', label: 'Reduction in report-generation time', note: 'Reported outcome following modernization work' },
  { value: '200+', count: 200, suffix: '+', label: 'BI professionals trained', note: 'Professional enablement and knowledge sharing' },
  { value: '30+', count: 30, suffix: '+', label: 'RFPs supported', note: 'Solutioning and technical input' },
];

export const heroKpis = [metrics[0], metrics[1], metrics[3], metrics[5]];

export type Pillar = { id: string; n: string; title: string; summary: string; skills: string[]; icon: string };

export const expertise: Pillar[] = [
  {
    id: 'bi', n: '01', icon: 'chart',
    title: 'Business Intelligence & Enterprise Analytics',
    summary: 'Architecting and delivering enterprise reporting and analytics platforms that are scalable, governed, performant and aligned to business decisions.',
    skills: ['Power BI architecture, Desktop, Service and Embedded', 'Microsoft Fabric and enterprise analytics foundations', 'Semantic modelling, DAX optimization and Power Query', 'DirectQuery, Composite Models and data connectivity', 'Dataflows Gen1/Gen2, refresh and performance optimization', 'Workspace strategy, deployment pipelines, RLS and RBAC', 'Legacy BI modernization and platform migration'],
  },
  {
    id: 'ba', n: '02', icon: 'layers',
    title: 'Business Analysis & Solution Architecture',
    summary: 'Connecting business objectives to solution design through structured discovery, requirement analysis, process understanding and architecture decisions.',
    skills: ['Stakeholder engagement and requirements discovery', 'Functional and non-functional requirement definition', 'Business process and reporting requirement analysis', 'KPI definition, metric alignment and data interpretation', 'Current-state assessment and target-state design', 'Solution options, feasibility and technical recommendations', 'Architecture documentation, delivery planning and review'],
  },
  {
    id: 'viz', n: '03', icon: 'panel',
    title: 'Data Visualization & Decision Experience',
    summary: 'Designing intuitive analytical experiences that turn complex information into clear, actionable insight for operational and executive audiences.',
    skills: ['Dashboard and report design', 'Information hierarchy, layout and visual storytelling', 'KPI frameworks, drill-through and interactive exploration', 'Power BI and Spotfire analytical applications', 'Usability, consistency and visualization standards', 'Performance-aware report design', 'Data interpretation and decision-support narratives'],
  },
  {
    id: 'ai', n: '04', icon: 'sparkles',
    title: 'Enterprise AI, Agentic AI & Automation',
    summary: 'Applying modern AI patterns to enterprise knowledge, workflows and applications—with attention to grounding, orchestration, security and human oversight.',
    skills: ['Generative AI and Azure OpenAI solution patterns', 'Retrieval-Augmented Generation (RAG) and hybrid retrieval', 'Vector databases and knowledge graphs', 'Multi-agent orchestration with AutoGen and CrewAI', 'AI assistants for CRM, customer support and knowledge access', 'Prompt engineering, guardrails and human-in-the-loop review', 'LLM fine-tuning experiments and workflow automation with n8n and Power Platform'],
  },
];

export const toolkit: { group: string; items: string[] }[] = [
  { group: 'BI & visualization', items: ['Power BI (Desktop, Service, Embedded)', 'Microsoft Fabric', 'Tableau', 'TIBCO Spotfire', 'SAP BusinessObjects'] },
  { group: 'Modelling & architecture', items: ['Semantic modelling', 'DAX optimization', 'TMDL / PBIP', 'DirectQuery', 'Composite Models', 'Row-Level Security', 'Dataflows Gen1/Gen2', 'Capacity management', 'Workspace governance & RBAC'] },
  { group: 'Business analysis', items: ['Requirements analysis', 'Stakeholder workshops', 'KPI definition', 'Process analysis', 'Solution assessment', 'Architecture documentation', 'UAT & release coordination'] },
  { group: 'Generative & agentic AI', items: ['Azure OpenAI', 'AutoGen', 'CrewAI', 'RAG', 'Vector databases', 'Knowledge graphs', 'Prompt engineering', 'Fine-tuning', 'Guardrails', 'Human-in-the-loop'] },
  { group: 'Languages', items: ['DAX', 'SQL', 'Power Query (M)', 'Python', 'PowerShell', 'JavaScript'] },
  { group: 'Application development', items: ['FastAPI', 'Streamlit', 'React JS', 'AutoGen', 'CrewAI'] },
  { group: 'Data platforms', items: ['Snowflake', 'Oracle', 'SQL Server', 'Azure SQL Database', 'ChromaDB', 'Neo4j'] },
  { group: 'Cloud & DevOps', items: ['Microsoft Azure', 'Azure OpenAI', 'Azure Blob Storage', 'Entra ID', 'Azure DevOps', 'Deployment Pipelines'] },
  { group: 'Automation & productivity', items: ['Power Automate', 'Power Apps', 'n8n', 'Git', 'GitHub', 'GitHub Copilot', 'VS Code'] },
];

export type CaseStudy = {
  slug: string; n: string; title: string; short: string; domain: string;
  challenge: string; approach: string; outcome: string; demonstrates: string; tech: string[]; stat: { value: string; label: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ai-bi-migration-accelerator', n: '01', domain: 'Enterprise AI',
    title: 'AI-assisted BI migration accelerator',
    short: 'Multi-agent workflow that turns legacy report metadata into Power BI semantic models, with human review at every stage.',
    stat: { value: 'Published', label: 'on Microsoft AppSource' },
    challenge: 'Legacy report logic can be difficult to re-engineer because SQL, variables, layouts and business rules are distributed across report definitions.',
    approach: 'Designed an AI-assisted workflow that extracts report SQL, layout and variable metadata; stages and indexes the metadata for retrieval; and coordinates analysis, design and development agents. Human review checkpoints are included between stages. The workflow generates TMDL-based semantic model artifacts delivered as Power BI projects, with traceability through work items and documentation. A React front end and Python/FastAPI backend support report selection, analysis and metadata Q&A.',
    outcome: 'An AI-powered BI migration accelerator was built and published on Microsoft AppSource. The architecture combines metadata extraction, retrieval, multi-agent orchestration, review gates and artifact generation.',
    demonstrates: 'Enterprise AI can support a complex BI modernization workflow when paired with traceability, structured review and clear delivery boundaries.',
    tech: ['Azure OpenAI', 'AutoGen', 'ChromaDB', 'Azure Blob Storage', 'PowerShell', 'TMDL/PBIP', 'React', 'FastAPI', 'Azure DevOps'],
  },
  {
    slug: 'enterprise-bi-modernization', n: '02', domain: 'Enterprise BI',
    title: 'Enterprise BI modernization and report rationalization',
    short: 'Rationalizing an estate of roughly 2,000 reports and migrating the in-scope reports to a governed Power BI platform.',
    stat: { value: '~2,000', label: 'reports rationalized' },
    challenge: 'A large enterprise reporting estate contained thousands of legacy reports across multiple platforms, creating complexity in ownership, maintenance and modernization priorities.',
    approach: 'Supported rationalization of an approximately 2,000-report estate, identifying reports to retain, migrate or retire. Migrated 50+ reports from Spotfire and 25+ reports from SAP BusinessObjects to Power BI, with parameter-driven filters, drill-through and visual parity. Implemented enterprise security and controlled deployment practices.',
    outcome: 'The modernization work was associated with a reported 30–50% reduction in report-generation time and a more governed Power BI reporting environment.',
    demonstrates: 'The ability to combine business analysis, migration planning, data modelling, visualization, security and delivery execution.',
    tech: ['Power BI', 'TIBCO Spotfire', 'SAP BusinessObjects', 'Snowflake', 'DAX', 'RLS', 'Premium/PPU workspaces', 'Deployment Pipelines'],
  },
  {
    slug: 'powerbi-fabric-governance', n: '03', domain: 'Enterprise BI',
    title: 'Power BI / Fabric governance and access model',
    short: 'Group-based access across hundreds of workspaces and thousands of reports, plus capacity and refresh optimization.',
    stat: { value: '~286 / ~5,700', label: 'workspaces / reports' },
    challenge: 'A large analytics estate required a consistent, manageable approach to access across hundreds of workspaces and thousands of reports.',
    approach: 'Contributed to access governance across approximately 286 workspaces and 5,700 reports, replacing direct user assignments with role-based Entra ID security groups for Admin, Member, Contributor and Viewer access. Also worked on capacity, dataset performance and background refresh optimization.',
    outcome: 'A more consistent group-based access model and stronger governance foundations for an enterprise BI/Fabric environment.',
    demonstrates: 'Enterprise-scale governance thinking that extends beyond report development into platform operations, access management and performance.',
    tech: ['Power BI', 'Microsoft Fabric', 'Entra ID', 'Workspace RBAC', 'RLS', 'Capacity management', 'Refresh optimization'],
  },
  {
    slug: 'cross-platform-analytics-modernization', n: '04', domain: 'Enterprise BI',
    title: 'Cross-platform analytics modernization',
    short: 'Moving Spotfire, Tableau and SAP BusinessObjects dashboards to Power BI while keeping the business logic people rely on.',
    stat: { value: '3 → 1', label: 'legacy BI platforms into Power BI' },
    challenge: 'Business teams needed to modernize established analytical dashboards while retaining key business logic and familiar decision workflows.',
    approach: 'Designed and supported migration and modernization across Spotfire, Tableau and SAP BusinessObjects environments into Power BI. Work included requirement analysis, data model design, complex measures, parameterization, report standards and validation.',
    outcome: 'Reusable migration and testing practices, consistent visualization standards and improved maintainability across the target analytics environment.',
    demonstrates: 'The combination of business analysis, platform expertise, visualization design and technical architecture required to modernize enterprise analytics.',
    tech: ['Power BI', 'Tableau', 'TIBCO Spotfire', 'SAP BusinessObjects', 'SQL', 'DAX', 'Snowflake'],
  },
];

export type Status = 'Exploring' | 'Building' | 'Built' | 'Deployed' | 'Published';
export const categories = ['Enterprise BI', 'Enterprise AI', 'Generative AI & RAG', 'Agentic AI', 'Automation & Engineering'] as const;
export type Category = (typeof categories)[number];

export type WorkItem = {
  title: string; category: Category; kind: 'Enterprise delivery' | 'Personal build'; status: Status; statusNote?: string;
  desc: string; tech: string[]; href: string; external: boolean; featured?: boolean;
};

export const statusMeaning: Record<Status, string> = {
  Exploring: 'Concept or feasibility exploration; not presented as a completed solution.',
  Building: 'Active implementation; features or validation may still be in progress.',
  Built: 'A working implementation exists; this does not automatically mean production deployment.',
  Deployed: 'Running in a deployed environment.',
  Published: 'Publicly released through a recognized distribution channel.',
};

const gh = (repo: string) => `${links.github}/${repo}`;

export const work: WorkItem[] = [
  { ...fromCase(0), featured: true, status: 'Published', category: 'Enterprise AI' },
  { ...fromCase(1), status: 'Deployed', category: 'Enterprise BI' },
  { ...fromCase(2), status: 'Deployed', category: 'Enterprise BI' },
  { ...fromCase(3), status: 'Deployed', category: 'Enterprise BI' },
  { title: 'Hybrid RAG & Knowledge Graph Studio', category: 'Generative AI & RAG', kind: 'Personal build', status: 'Built', desc: 'Combines vector retrieval with a knowledge graph to answer questions using retrieved context, with guardrails and clarification handling.', tech: ['ChromaDB', 'Neo4j', 'Python', 'Streamlit'], href: gh('tn-scheme-graph-rag'), external: true },
  { title: 'Tamil Nadu Agriculture Scheme Assistant', category: 'Generative AI & RAG', kind: 'Personal build', status: 'Built', statusNote: 'Third place · 89/100', desc: 'A retrieval-based assistant over agriculture scheme documents, designed to help users find relevant scheme information from a curated knowledge base.', tech: ['Python', 'RAG', 'Vector retrieval', 'Streamlit'], href: gh('tn-agri-schemes-rag'), external: true },
  { title: 'CRM Multi-Agent Investigation System', category: 'Agentic AI', kind: 'Personal build', status: 'Built', desc: 'Coordinates specialist agents and structured tools to investigate a complex customer case across IT incidents, billing records and case information.', tech: ['AutoGen', 'Python', 'Agent tools'], href: gh('crm-multi-agent-system'), external: true },
  { title: 'AI Agent Infrastructure & Deployment', category: 'Agentic AI', kind: 'Personal build', status: 'Building', statusNote: 'Evolving', desc: 'Documents a self-hosted agent environment, deployment setup, operational configuration and integration considerations.', tech: ['Hermes Agent', 'Ubuntu VPS', 'Docker'], href: gh('hermes-agent-vps-assistant'), external: true },
  { title: 'AI Workflow Automation', category: 'Automation & Engineering', kind: 'Personal build', status: 'Built', desc: 'Automates an email-driven workflow using an AI agent and connected services, demonstrating practical orchestration and integration patterns.', tech: ['n8n', 'Gmail integration', 'Docker'], href: gh('n8n-gmail-ai-agent'), external: true },
  { title: 'Prompt Architecture Toolkit', category: 'Automation & Engineering', kind: 'Personal build', status: 'Built', desc: 'A structured prompt-design project that organizes prompts into reusable patterns and improves consistency in task specification.', tech: ['Python', 'Prompt frameworks'], href: gh('json-prompt-architect'), external: true },
  { title: 'AI Application & Guardrails', category: 'Generative AI & RAG', kind: 'Personal build', status: 'Built', desc: 'A Streamlit-based AI application demonstrating application flow, user interaction and safety-oriented moderation and guardrail patterns.', tech: ['Python', 'Streamlit', 'Moderation guardrails'], href: gh('your-ai-assistance'), external: true },
];

function fromCase(i: number): Omit<WorkItem, 'status' | 'category'> {
  const c = caseStudies[i];
  return { title: c.title, kind: 'Enterprise delivery', desc: c.short, tech: c.tech.slice(0, 5), href: `/work/${c.slug}/`, external: false };
}

export const recognition = {
  feature: { value: '89/100', title: 'Third place', detail: 'AI Buildathon', note: 'Retrieval-based assistant over agriculture scheme documents.' },
  items: [
    { title: 'Highest individual recognition', detail: 'Received the highest individual recognition award twice.' },
    { title: 'Performance recognition', detail: 'Received 15 performance awards across professional roles.' },
    { title: 'Innovation challenge', detail: 'Innovation challenge winner.' },
    { title: 'Hackathon', detail: 'Hackathon runner-up.' },
    { title: 'Consistency', detail: 'Recognized for 100% consistency in a technical programme.' },
  ],
};

export const philosophy = {
  intro: 'I start with the business decision, process or user problem—not with a preferred tool. I work to understand the current environment, identify constraints and risks, clarify what success means, and then design a solution that is practical to build, govern and maintain.',
  steps: [
    { t: 'Understand the context', d: 'Stakeholders, users, decisions, data, processes and constraints.' },
    { t: 'Make requirements explicit', d: 'Functional needs, quality expectations, security and measurable outcomes.' },
    { t: 'Design for the whole lifecycle', d: 'Architecture, integration, performance, governance, deployment and support.' },
    { t: 'Use AI deliberately', d: 'Apply retrieval, agents or automation where they improve a real workflow.' },
    { t: 'Keep people accountable', d: 'Validation, traceability and human review for consequential outputs.' },
    { t: 'Enable adoption', d: 'Document decisions, share knowledge and help teams operate with confidence.' },
  ],
  principles: [
    'Business value before technology novelty.',
    'Trusted data and clear definitions before sophisticated analytics.',
    'Governance and security as design considerations, not afterthoughts.',
    'Visual clarity and usability alongside technical correctness.',
    'AI outputs should be grounded, reviewable and appropriately constrained.',
    'Build for maintainability and knowledge transfer.',
  ],
  bring: [
    { t: 'Business and stakeholder understanding', d: 'Clarify the problem, identify the decision or process that needs to improve, and translate it into actionable requirements.' },
    { t: 'Analytical design', d: 'Shape data models, measures, KPIs, dashboards and visual experiences around how people actually work.' },
    { t: 'Architecture and governance', d: 'Design scalable, secure and maintainable BI and AI-enabled solutions.' },
    { t: 'Hands-on engineering', d: 'Move beyond conceptual designs to working applications, integrations, automations and prototypes.' },
    { t: 'Delivery leadership', d: 'Coordinate teams, guide technical decisions, support quality and enable users through knowledge sharing.' },
  ],
};

export const education = {
  degree: 'Bachelor of Technology (B.Tech) — Computer Science & Information Technology',
  school: 'Jawaharlal Nehru Technological University (JNTU), Andhra Pradesh, India',
  year: '2005',
  languages: [
    { l: 'English', level: 'Professional' },
    { l: 'Telugu', level: 'Native' },
    { l: 'Tamil', level: 'Fluent' },
    { l: 'Hindi', level: 'Conversational' },
  ],
};

export const connect = {
  heading: 'Connect, exchange ideas and explore technology.',
  text: 'I value conversations with people working across enterprise analytics, BI modernization, data visualization, AI engineering and intelligent automation. I welcome opportunities to exchange ideas, share practical lessons and learn from the wider technology community.',
};

export const marquee = ['Power BI', 'Microsoft Fabric', 'Semantic modelling', 'DAX', 'Spotfire', 'Tableau', 'SAP BusinessObjects', 'Snowflake', 'Azure OpenAI', 'RAG', 'Knowledge graphs', 'AutoGen', 'CrewAI', 'Guardrails', 'n8n', 'Power Automate'];
