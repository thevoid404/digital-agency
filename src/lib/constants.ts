// ─── Site-wide constants ────────────────────────────────────────────────────

export const SITE = {
  name: 'Nexus Studio',
  tagline: 'We build the future, one line at a time.',
  description:
    'Nexus Studio is a premium digital agency specialising in full-stack web development, AI automation, SaaS platforms, and bespoke software solutions.',
  url: 'https://nexusstudio.dev',
  email: 'hello@nexusstudio.dev',
  phone: '+1 (555) 000-1234',
  address: '100 Innovation Drive, San Francisco, CA 94105',
  social: {
    twitter: 'https://twitter.com/nexusstudio',
    linkedin: 'https://linkedin.com/company/nexusstudio',
    github: 'https://github.com/nexusstudio',
    dribbble: 'https://dribbble.com/nexusstudio',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES = [
  {
    id: 'fullstack',
    icon: 'Globe',
    title: 'Full-Stack Web Development',
    short: 'Blazing-fast, scalable web applications built with modern frameworks.',
    description:
      'We architect and build performant web applications that scale — from MVPs to enterprise platforms — using Next.js, React, Node.js, and beyond.',
    color: 'from-violet-500 to-indigo-500',
  },
  {
    id: 'saas',
    icon: 'Layers',
    title: 'SaaS Development',
    short: 'Turn your idea into a revenue-generating product faster than ever.',
    description:
      'End-to-end SaaS product development: multi-tenancy, billing integrations, onboarding flows, and real-time dashboards — all production-ready.',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'ai-agents',
    icon: 'Bot',
    title: 'AI Agent Development',
    short: 'Autonomous AI systems that work while you sleep.',
    description:
      'We design and build intelligent agents using LLMs, RAG pipelines, and tool-use frameworks that automate complex reasoning and decision-making tasks.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'ai-automation',
    icon: 'Zap',
    title: 'AI Automation',
    short: 'Eliminate repetitive work with smart, adaptive automation.',
    description:
      'From document processing to workflow orchestration, we integrate AI-powered automation that learns from your business data and adapts over time.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'bpa',
    icon: 'Settings',
    title: 'Business Process Automation',
    short: "Streamline operations and reclaim your team's time.",
    description:
      'We map, model, and automate your key business workflows using RPA, event-driven architectures, and custom integration layers.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'mobile',
    icon: 'Smartphone',
    title: 'Mobile App Development',
    short: 'Beautiful, native-feeling apps for iOS & Android.',
    description:
      'Cross-platform mobile applications built with React Native and Expo that deliver truly native performance and polished user experiences.',
    color: 'from-purple-500 to-violet-500',
  },
  {
    id: 'custom-software',
    icon: 'Code2',
    title: 'Custom Software Solutions',
    short: "When off-the-shelf software simply isn't enough.",
    description:
      'Bespoke software engineered around your exact constraints — legacy modernisation, real-time systems, complex data pipelines, and more.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'uiux',
    icon: 'Palette',
    title: 'UI/UX Design',
    short: 'Interfaces your users will love — and remember.',
    description:
      'Research-backed design systems, prototypes, and polished interfaces that balance aesthetics with usability and conversion.',
    color: 'from-red-500 to-pink-500',
  },
  {
    id: 'api',
    icon: 'Plug',
    title: 'API Integrations',
    short: 'Connect your tools. Unify your data.',
    description:
      'We design robust, well-documented APIs and integrate any third-party service — payment gateways, CRMs, ERPs, data warehouses — seamlessly.',
    color: 'from-teal-500 to-emerald-500',
  },
  {
    id: 'consulting',
    icon: 'Lightbulb',
    title: 'Technical Consulting',
    short: 'Strategic clarity for complex technical challenges.',
    description:
      'Architecture reviews, technology selection, team augmentation, and roadmap planning — we help you make the right decisions early.',
    color: 'from-indigo-500 to-purple-500',
  },
] as const;

export const STATS = [
  { value: 150, suffix: '+', label: 'Projects Delivered' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 12, suffix: '+', label: 'Years Experience' },
  { value: 40, suffix: '+', label: 'Team Members' },
] as const;

export const METRICS = [
  {
    id: 'uptime',
    prefix: '',
    value: 99.9,
    suffix: '%',
    label: 'Uptime SLA',
    sublabel: 'Across all managed platforms',
    icon: 'Shield',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'client-value',
    prefix: '$',
    value: 10,
    suffix: 'M+',
    label: 'Client Value Created',
    sublabel: 'In revenue & cost savings',
    icon: 'TrendingUp',
    color: 'from-violet-500 to-indigo-500',
  },
  {
    id: 'ai-workflows',
    prefix: '',
    value: 40,
    suffix: '+',
    label: 'AI Workflows Deployed',
    sublabel: 'Production LLM & automation pipelines',
    icon: 'Bot',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'engineers',
    prefix: '',
    value: 150,
    suffix: '+',
    label: 'Projects Shipped',
    sublabel: 'On time and under budget',
    icon: 'Rocket',
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'satisfaction',
    prefix: '',
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    sublabel: 'Based on post-project surveys',
    icon: 'Star',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'team',
    prefix: '',
    value: 12,
    suffix: '+',
    label: 'Years in Business',
    sublabel: 'Trusted by startups & Fortune 500s',
    icon: 'Calendar',
    color: 'from-purple-500 to-violet-500',
  },
] as const;

export const INDUSTRIES = [
  {
    id: 'fintech',
    icon: 'Banknote',
    title: 'Fintech & Payments',
    description: 'Regulatory-compliant platforms, real-time transaction engines, and open-banking integrations.',
    tags: ['PCI-DSS', 'Open Banking', 'Blockchain'],
    gradient: 'from-emerald-600/20 to-teal-600/10',
    accent: 'hsl(158 64% 52%)',
  },
  {
    id: 'healthtech',
    icon: 'HeartPulse',
    title: 'Healthtech & MedTech',
    description: 'HIPAA-compliant telehealth platforms, patient data systems, and AI-powered diagnostics.',
    tags: ['HIPAA', 'HL7 FHIR', 'AI Diagnostics'],
    gradient: 'from-rose-600/20 to-pink-600/10',
    accent: 'hsl(350 80% 60%)',
  },
  {
    id: 'saas-platforms',
    icon: 'Cloud',
    title: 'SaaS Platforms',
    description: 'Multi-tenant architectures, usage-based billing, and growth-optimised onboarding funnels.',
    tags: ['Multi-tenant', 'Stripe', 'PLG'],
    gradient: 'from-violet-600/20 to-indigo-600/10',
    accent: 'hsl(258 80% 66%)',
  },
  {
    id: 'ecommerce',
    icon: 'ShoppingCart',
    title: 'E-Commerce & Retail',
    description: 'High-conversion storefronts, inventory intelligence, and personalised recommendation engines.',
    tags: ['Headless', 'AI Recs', 'Real-time Inventory'],
    gradient: 'from-amber-600/20 to-orange-600/10',
    accent: 'hsl(38 92% 56%)',
  },
  {
    id: 'enterprise-ai',
    icon: 'BrainCircuit',
    title: 'Enterprise AI',
    description: 'LLM deployments, RAG knowledge bases, agentic pipelines, and AI governance frameworks.',
    tags: ['LLMs', 'RAG', 'AI Governance'],
    gradient: 'from-cyan-600/20 to-blue-600/10',
    accent: 'hsl(193 80% 52%)',
  },
  {
    id: 'logistics',
    icon: 'Truck',
    title: 'Logistics & Supply Chain',
    description: 'Route optimisation, IoT fleet tracking, warehouse automation, and predictive demand forecasting.',
    tags: ['IoT', 'Route Optimisation', 'Predictive AI'],
    gradient: 'from-blue-600/20 to-sky-600/10',
    accent: 'hsl(217 91% 60%)',
  },
] as const;

export const TECH_PILLARS = [
  {
    id: 'performance',
    icon: 'Gauge',
    title: 'Performance-First',
    body: "We engineer for speed from day one. Every architecture decision is evaluated against its runtime cost — because milliseconds translate directly into revenue.",
  },
  {
    id: 'scalability',
    icon: 'ArrowUpRight',
    title: 'Built to Scale',
    body: 'Our systems are designed to handle 10x your current load without rewrites. Horizontal scaling, event-driven patterns, and stateless services are our defaults.',
  },
  {
    id: 'ai-native',
    icon: 'Sparkles',
    title: 'AI-Native by Design',
    body: 'AI is not a bolt-on feature. We architect systems that treat AI inference as a first-class citizen — with observability, fallback strategies, and cost management.',
  },
  {
    id: 'security',
    icon: 'Lock',
    title: 'Security by Default',
    body: 'From zero-trust networking to encrypted data pipelines and rigorous dependency auditing, security is baked into every layer — not applied as an afterthought.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover & Define',
    description:
      'Deep-dive workshops to understand your goals, constraints, users, and success metrics. No code before clarity.',
    details: ['Stakeholder Interviews', 'User Research & Journey Mapping', 'Technical Feasibility Audit', 'Scope & Metric Alignment'],
  },
  {
    step: '02',
    title: 'Design & Architect',
    description:
      'System architecture, data models, and interactive prototypes — reviewed together before a single component is built.',
    details: ['Cloud Architecture Blueprint', 'UI/UX Design System', 'Database & API Schema', 'Security & Compliance Matrix'],
  },
  {
    step: '03',
    title: 'Build & Iterate',
    description:
      'Agile sprints with weekly demos. Continuous integration, automated tests, and rapid feedback loops keep quality high.',
    details: ['Modular Component Development', 'Continuous Integration / Deployment', 'Rigorous Automated Testing', 'Weekly Live Previews'],
  },
  {
    step: '04',
    title: 'Launch & AI Deployment',
    description:
      'Production deployment, LLM fine-tuning, automated monitoring, and post-launch support as your product scales.',
    details: ['Zero-Downtime Migration', 'LLM Guardrails & Monitoring', 'Performance Optimisation', 'Dedicated SLA Support'],
  },
] as const;

export const PORTFOLIO_PROJECTS = [
  {
    id: 'apex-finance',
    title: 'Apex Global Financial Portal',
    category: 'Web App',
    description: 'High-frequency algorithmic trading dashboard with real-time WebSocket telemetry and sub-50ms rendering performance.',
    tags: ['Web App', 'Fintech', 'Next.js', 'WebSockets'],
    gradient: 'from-emerald-500/20 to-cyan-500/20',
    color: 'hsl(158 64% 52%)',
    featured: true,
    bentoSpan: 'md:col-span-2 md:row-span-2',
    liveUrl: 'https://apex.nexusstudio.dev',
    githubUrl: 'https://github.com/nexusstudio/apex-financial-portal',
    caseStudyUrl: '#case-study',
    highlightMetric: '< 50ms Telemetry',
    image: '/projects/apex.png',
  },
  {
    id: 'synth-ai',
    title: 'Synthetix AI Copilot',
    category: 'AI',
    description: 'Autonomous customer operations agent processing 100k+ support tickets per day using custom RAG pipelines.',
    tags: ['AI', 'LLMs', 'RAG', 'Python'],
    gradient: 'from-violet-500/20 to-purple-500/20',
    color: 'hsl(258 80% 66%)',
    featured: false,
    bentoSpan: 'md:col-span-1 md:row-span-2',
    liveUrl: 'https://synthetix.nexusstudio.dev',
    githubUrl: 'https://github.com/nexusstudio/synthetix-ai-copilot',
    caseStudyUrl: '#case-study',
    highlightMetric: '100k+ Tickets/day',
    image: '/projects/synthetix.png',
  },
  {
    id: 'hyper-logistics',
    title: 'Hyperion Supply Chain OS',
    category: 'Automation',
    description: 'Automated warehouse fleet orchestration system lowering fulfillment latency by 38% for global logistics.',
    tags: ['Automation', 'IoT', 'GraphQL', 'Rust'],
    gradient: 'from-cyan-500/20 to-blue-500/20',
    color: 'hsl(185 80% 52%)',
    featured: false,
    bentoSpan: 'md:col-span-1',
    liveUrl: 'https://hyperion.nexusstudio.dev',
    githubUrl: 'https://github.com/nexusstudio/hyperion-supply-chain',
    caseStudyUrl: '#case-study',
    highlightMetric: '-38% Latency',
    image: '',
  },
  {
    id: 'pulse-health',
    title: 'PulseCare Telehealth Suite',
    category: 'Web App',
    description: 'HIPAA-compliant video diagnostic platform serving 2M+ patients with real-time biometric streaming.',
    tags: ['Web App', 'Healthtech', 'WebRTC', 'React Native'],
    gradient: 'from-rose-500/20 to-pink-500/20',
    color: 'hsl(350 80% 60%)',
    featured: false,
    bentoSpan: 'md:col-span-2',
    liveUrl: 'https://pulsecare.nexusstudio.dev',
    githubUrl: 'https://github.com/nexusstudio/pulsecare-telehealth',
    caseStudyUrl: '#case-study',
    highlightMetric: '2M+ Patients',
    image: '',
  },
  {
    id: 'nexus-vault',
    title: 'OmniFlow Business Process Engine',
    category: 'Automation',
    description: 'No-code business workflow builder automating complex ERP document extraction and compliance filing.',
    tags: ['Automation', 'AI', 'OCR', 'Node.js'],
    gradient: 'from-amber-500/20 to-orange-500/20',
    color: 'hsl(38 92% 56%)',
    featured: false,
    bentoSpan: 'md:col-span-1',
    liveUrl: 'https://omniflow.nexusstudio.dev',
    githubUrl: 'https://github.com/nexusstudio/omniflow-bpa',
    caseStudyUrl: '#case-study',
    highlightMetric: '99.8% Accuracy',
    image: '',
  },
  {
    id: 'strata-cloud',
    title: 'Strata Cloud Analytics',
    category: 'SaaS',
    description: 'Enterprise multi-tenant observability platform processing 5TB of log streams daily with zero downtime.',
    tags: ['SaaS', 'Cloud', 'ClickHouse', 'Tailwind'],
    gradient: 'from-indigo-500/20 to-blue-500/20',
    color: 'hsl(217 91% 60%)',
    featured: false,
    bentoSpan: 'md:col-span-2',
    liveUrl: 'https://stratacloud.nexusstudio.dev',
    githubUrl: 'https://github.com/nexusstudio/strata-cloud-observability',
    caseStudyUrl: '#case-study',
    highlightMetric: '5TB Logs/day',
    image: '',
  },
];

export const FLAGSHIP_CASE_STUDY = {
  client: 'Aetheria Health Inc.',
  title: 'AI Diagnostic Engine & Global Telehealth Platform',
  problem: 'Aetheria needed to process 500,000+ medical images monthly with high accuracy while maintaining strict HIPAA compliance and zero downtime.',
  solution: 'Engineered an end-to-end cloud platform featuring a custom vision-RAG pipeline for preliminary medical image analysis, paired with a WebRTC consultation suite.',
  architecture: [
    { title: 'Edge Ingestion', desc: 'Secure WebRTC & FHIR REST APIs' },
    { title: 'AI Processing Engine', desc: 'Custom Vision Model + RAG Vector DB' },
    { title: 'Data Vault', desc: 'HIPAA-Encrypted PostgreSQL + S3 Storage' },
    { title: 'Doctor Dashboard', desc: 'Next.js 16 WebApp with Sub-100ms Latency' },
  ],
  results: [
    { value: '99.4%', label: 'Diagnostic Precision' },
    { value: '4.2x', label: 'Patient Throughput Increase' },
    { value: '< 45ms', label: 'Global Video Stream Latency' },
    { value: '$3.5M', label: 'Annual Operational Savings' },
  ],
};

export const TESTIMONIALS = [
  {
    quote: 'Nexus Studio completely transformed our infrastructure. Their AI automation pipeline saved our operations team over 2,000 hours per month.',
    author: 'Elena Rostova',
    role: 'Chief Technology Officer',
    company: 'Synthetix Cloud',
    rating: 5,
  },
  {
    quote: 'The speed of execution and engineering quality were unmatched. They delivered our fintech platform 3 weeks ahead of schedule with zero production bugs.',
    author: 'Marcus Vance',
    role: 'VP of Product',
    company: 'Apex Global Financial',
    rating: 5,
  },
  {
    quote: 'Rarely do you find an agency that truly understands both high-level business strategy and deep AI engineering. Nexus Studio is in a class of their own.',
    author: 'Dr. Sarah Lin',
    role: 'Co-Founder & CEO',
    company: 'Aetheria Health',
    rating: 5,
  },
];

export const FAQS = [
  {
    q: 'How does your agency handle project scope, timelines, and budgets?',
    a: 'We operate with strict fixed-scope or dedicated agile team sprints with zero hidden fees. After our initial Discovery phase, we provide a guaranteed deliverable roadmap with weekly production demos.',
  },
  {
    q: 'Do you offer ongoing maintenance and post-launch AI monitoring?',
    a: 'Yes. We offer dedicated SLA support tiers that cover continuous monitoring, security updates, cloud cost optimization, and ongoing LLM fine-tuning to prevent model drift.',
  },
  {
    q: 'Can you integrate AI agents into our existing legacy software?',
    a: 'Absolutely. We specialize in building secure API wrapper layers and event-driven connectors that inject modern LLM capabilities into legacy ERPs, databases, and custom backends without requiring full rewrites.',
  },
  {
    q: 'What is your stack recommendation for enterprise SaaS and Web Applications?',
    a: 'Our default production stack is Next.js (App Router), TypeScript, Tailwind CSS, Node.js/Python microservices, PostgreSQL with Prisma/Drizzle, and vector databases (Pinecone/Qdrant) for AI workloads.',
  },
  {
    q: 'How quickly can we kick off a new engagement?',
    a: 'Following our initial technical alignment call and proposal approval, we typically initiate Discovery workshops within 3 to 5 business days.',
  },
];
