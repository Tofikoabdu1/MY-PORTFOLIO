export type ProjectSlug = 'library' | 'insurance' | 'blog' | 'tracker';

export interface ProjectDecision {
  title: string;
  description: string;
}

export interface ProjectItem {
  slug: ProjectSlug;
  shortLabel: string;
  category: string;
  shortCategory: string;
  title: string;
  cardSummary: string;
  detailSummary: string;
  url: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  metric1Label: string;
  metric1Value: string;
  metric2Label: string;
  metric2Value: string;
  archHeadline: string;
  archBody: string;
  decisions: [ProjectDecision, ProjectDecision];
  tags: string[];
  githubUrl: string;
  status: string;
}

export const CONTACT_EMAIL = 'tofik.abdulkerim@astu.edu.et';
export const GITHUB_URL = 'https://github.com/Tofikoabdu1';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/tofik-dev';
export const RESUME_URL =
  'https://drive.google.com/file/d/1KABcmeHWSlb90I9BOTrklDxxNmGBeu4u/view?usp=sharing';

export const CONTACT_ORB_IMAGE = '/images/contact-orb.jpg';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'library',
    shortLabel: 'Library System',
    category: 'MERN · FULL STACK ARCHITECTURE',
    shortCategory: 'MERN · FULL STACK',
    title: 'Library Management System',
    cardSummary:
      'Full-stack catalog, automated circulation workflows, and role-based access control.',
    detailSummary:
      'Full-stack catalog, automated circulation workflows, and role-based access control engineered for fast indexed search and zero-conflict loan tracking.',
    url: 'library.tofik.dev',
    image: '/images/project-library.jpg',
    imageAlt: 'Library Management System dark-mode web application preview',
    metric1Label: 'LATENCY P95',
    metric1Value: '18 ms',
    metric2Label: 'TEST COVERAGE',
    metric2Value: '94.2%',
    archHeadline: 'Built for predictable throughput.',
    archBody:
      'Designed around atomic circulation transactions in MongoDB, compound text indexes for sub-20ms catalog queries, and stateless JWT role-based access control separating librarian, student, and admin workflows.',
    decisions: [
      {
        title: 'Data Integrity',
        description:
          'Optimistic concurrency checks prevent double-checkout race conditions under concurrent requests.',
      },
      {
        title: 'API Restraint',
        description:
          'Schema-validated REST endpoints with cursor pagination and deterministic error envelopes.',
      },
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    githubUrl: 'https://github.com/Tofikoabdu1',
    status: 'Production Ready',
  },
  {
    slug: 'insurance',
    shortLabel: 'Insurance ML',
    category: 'MACHINE LEARNING · ACTUARIAL ANALYTICS',
    shortCategory: 'ML · ANALYTICS',
    title: 'Insurance Risk Analytics',
    cardSummary:
      'Predictive claim-severity modeling, actuarial feature engineering, and risk segmentation.',
    detailSummary:
      'Predictive claim-severity modeling, actuarial feature engineering, and risk segmentation pipeline with calibrated gradient-boosted trees.',
    url: 'risk-ml.tofik.dev',
    image: '/images/project-insurance.jpg',
    imageAlt: 'Insurance Risk Analytics machine learning dashboard preview',
    metric1Label: 'VALIDATION AUC',
    metric1Value: '0.89 AUC',
    metric2Label: 'TRAINING CORPUS',
    metric2Value: '1.2M rows',
    archHeadline: 'Calibrated risk scoring at scale.',
    archBody:
      'Built a reproducible scikit-learn and XGBoost training pipeline with stratified cross-validation, SHAP explainability outputs, and automated distribution drift checks.',
    decisions: [
      {
        title: 'Feature Engineering',
        description:
          'Domain-specific exposure ratios and historical claim frequency encodings reduce variance on sparse cohorts.',
      },
      {
        title: 'Model Calibration',
        description:
          'Isotonic calibration aligns predicted loss probabilities with empirical actuarial claim distributions.',
      },
    ],
    tags: ['Python', 'scikit-learn', 'XGBoost', 'Pandas'],
    githubUrl: 'https://github.com/Tofikoabdu1',
    status: 'Validated Pipeline',
  },
  {
    slug: 'blog',
    shortLabel: 'Blog App',
    category: 'WEB · TECHNICAL PUBLISHING',
    shortCategory: 'WEB · PUBLISHING',
    title: 'Blog Application',
    cardSummary:
      'Minimalist technical publishing platform with split-pane Markdown and syntax highlighting.',
    detailSummary:
      'Minimalist technical publishing platform with split-pane Markdown authoring, server-rendered syntax highlighting, and clean typographic hierarchy.',
    url: 'notes.tofik.dev',
    image: '/images/project-blog.jpg',
    imageAlt: 'Minimalist developer Blog Application markdown editor preview',
    metric1Label: 'LIGHTHOUSE LCP',
    metric1Value: '99 LCP',
    metric2Label: 'READER PAYLOAD',
    metric2Value: '0 KB JS',
    archHeadline: 'Zero-bloat reading and authoring.',
    archBody:
      'Server-first Next.js App Router architecture backed by PostgreSQL, delivering static-cached reading pages, instant draft previews, and deterministic code highlighting.',
    decisions: [
      {
        title: 'Server-First Rendering',
        description:
          'Articles compile on the server so reader views ship semantic HTML and CSS with zero hydration overhead.',
      },
      {
        title: 'Markdown Pipeline',
        description:
          'Custom AST transforms validate headings, generate anchor links, and highlight code blocks at publish time.',
      },
    ],
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind'],
    githubUrl: 'https://github.com/Tofikoabdu1',
    status: 'Production Ready',
  },
  {
    slug: 'tracker',
    shortLabel: 'Project Tracker',
    category: 'PRODUCTIVITY · REAL-TIME SYNC',
    shortCategory: 'PRODUCTIVITY · SYNC',
    title: 'Project Tracker',
    cardSummary:
      'Keyboard-first issue triage, sprint velocity tracking, and real-time team status updates.',
    detailSummary:
      'Keyboard-first issue triage, sprint velocity tracking, and real-time team status updates inspired by modern developer issue trackers.',
    url: 'tracker.tofik.dev',
    image: '/images/project-tracker.jpg',
    imageAlt: 'Project Tracker sprint board and issue triage preview',
    metric1Label: 'SYNC LATENCY',
    metric1Value: '12 ms sync',
    metric2Label: 'BOARD FRAME RATE',
    metric2Value: '60 FPS',
    archHeadline: 'Instantaneous multiplayer state.',
    archBody:
      'Optimistic UI state paired with WebSocket room broadcasts and Redis pub/sub fanout so board mutations propagate instantaneously across connected clients.',
    decisions: [
      {
        title: 'Optimistic State',
        description:
          'Local mutations commit immediately with sequence-numbered reconciliation if server validation rejects.',
      },
      {
        title: 'Pub/Sub Fanout',
        description:
          'Redis channels partition workspace events cleanly to sustain sub-15ms cross-client delivery.',
      },
    ],
    tags: ['React', 'Node.js', 'WebSockets', 'Redis'],
    githubUrl: 'https://github.com/Tofikoabdu1',
    status: 'Production Ready',
  },
];

export interface HighlightCard {
  kicker: string;
  title: string;
  organization: string;
}

export const HIGHLIGHTS: HighlightCard[] = [
  {
    kicker: 'AWARD · NOV 2025',
    title: 'National Competitive Programming Award',
    organization: 'ALX Ethiopia',
  },
  {
    kicker: 'LEADERSHIP',
    title: 'Vice President',
    organization: 'CSEC ASTU',
  },
  {
    kicker: 'ENGINEERING',
    title: 'Software Engineering Intern',
    organization: 'A2SV (Africa to Silicon Valley)',
  },
  {
    kicker: 'EDUCATION · 2027',
    title: 'B.Sc. Computer Science & Engineering',
    organization: 'ASTU',
  },
];

export interface TimelineEntry {
  title: string;
  period: string;
  description: string;
  featured?: boolean;
}

export const TIMELINE: TimelineEntry[] = [
  {
    title: 'National Competitive Programming Award — ALX',
    period: 'Nov 2025',
    description:
      'Top national placement solving graph, dynamic programming, and data-structure challenges under contest constraints.',
    featured: true,
  },
  {
    title: 'Software Engineering Intern — A2SV',
    period: '2025 — Present',
    description:
      'Engineering scalable full-stack features, API design, and rigorous algorithmic problem solving with Africa to Silicon Valley.',
    featured: true,
  },
  {
    title: 'Vice President — CSEC ASTU',
    period: '2024 — Present',
    description:
      'Leading technical workshops, competitive programming bootcamps, and peer engineering mentorship at ASTU.',
  },
  {
    title: 'B.Sc. Computer Science & Engineering — ASTU',
    period: 'Expected 2027',
    description:
      'Core coursework in algorithms, operating systems, distributed computing, and statistical machine learning.',
  },
];

export interface SkillGroup {
  label: string;
  skills: { id: string; label: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'LANGUAGES',
    skills: [
      { id: 'Python', label: 'Python' },
      { id: 'TypeScript', label: 'TypeScript' },
      { id: 'C++', label: 'C++' },
      { id: 'JavaScript', label: 'JavaScript' },
      { id: 'SQL', label: 'SQL' },
    ],
  },
  {
    label: 'FRONTEND',
    skills: [
      { id: 'React', label: 'React' },
      { id: 'Next.js', label: 'Next.js' },
      { id: 'Tailwind CSS', label: 'Tailwind CSS' },
    ],
  },
  {
    label: 'BACKEND',
    skills: [
      { id: 'Node.js', label: 'Node.js' },
      { id: 'Express', label: 'Express' },
      { id: 'MongoDB', label: 'MongoDB' },
      { id: 'PostgreSQL', label: 'PostgreSQL' },
    ],
  },
  {
    label: 'ML / DATA & TOOLS',
    skills: [
      { id: 'scikit-learn', label: 'scikit-learn' },
      { id: 'Pandas', label: 'Pandas' },
      { id: 'Docker', label: 'Docker' },
      { id: 'Git', label: 'Git' },
    ],
  },
];

export type SkillDomain = 'all' | 'Languages' | 'Frontend' | 'Backend' | 'ML';

export interface ConstellationNode {
  name: string;
  group: Exclude<SkillDomain, 'all'>;
  desc: string;
  projects: { title: string; slug?: ProjectSlug; href: string }[];
  level: string;
  x: number;
  y: number;
  z: number;
}

export const CONSTELLATION_NODES: ConstellationNode[] = [
  {
    name: 'Python',
    group: 'Languages',
    desc: 'Algorithmic problem solving, data pipelines, and ML modeling.',
    projects: [{ title: 'Insurance Risk Analytics', slug: 'insurance', href: '/projects?project=insurance' }],
    level: 'Production',
    x: -0.75,
    y: -0.45,
    z: 0.35,
  },
  {
    name: 'TypeScript',
    group: 'Languages',
    desc: 'Strict type-safe application logic across full-stack React, Next.js, and Node.js services.',
    projects: [
      { title: 'Blog Application', slug: 'blog', href: '/projects?project=blog' },
      { title: 'Project Tracker', slug: 'tracker', href: '/projects?project=tracker' },
    ],
    level: 'Production',
    x: 0.65,
    y: -0.5,
    z: 0.4,
  },
  {
    name: 'C++',
    group: 'Languages',
    desc: 'High-speed competitive programming and graph/DP contest implementations.',
    projects: [{ title: 'ALX National Award', href: '/#experience' }],
    level: 'Competitive',
    x: -0.85,
    y: 0.35,
    z: -0.35,
  },
  {
    name: 'React',
    group: 'Frontend',
    desc: 'Component-driven interfaces with optimistic state and responsive layouts.',
    projects: [
      { title: 'Library Management System', slug: 'library', href: '/projects?project=library' },
      { title: 'Project Tracker', slug: 'tracker', href: '/projects?project=tracker' },
    ],
    level: 'Production',
    x: 0.25,
    y: 0.05,
    z: 0.7,
  },
  {
    name: 'Next.js',
    group: 'Frontend',
    desc: 'Server-first rendering, App Router, and edge-ready publishing workflows.',
    projects: [{ title: 'Blog Application', slug: 'blog', href: '/projects?project=blog' }],
    level: 'Production',
    x: 0.85,
    y: 0.2,
    z: -0.2,
  },
  {
    name: 'Tailwind CSS',
    group: 'Frontend',
    desc: 'Token-driven design systems and utility-first responsive styling.',
    projects: [
      { title: 'Blog Application', slug: 'blog', href: '/projects?project=blog' },
      { title: 'Project Tracker', slug: 'tracker', href: '/projects?project=tracker' },
    ],
    level: 'Production',
    x: 0.55,
    y: -0.1,
    z: 0.65,
  },
  {
    name: 'Node.js',
    group: 'Backend',
    desc: 'Event-driven REST APIs and WebSocket real-time sync services.',
    projects: [
      { title: 'Library Management System', slug: 'library', href: '/projects?project=library' },
      { title: 'Project Tracker', slug: 'tracker', href: '/projects?project=tracker' },
    ],
    level: 'Production',
    x: -0.1,
    y: 0.65,
    z: 0.2,
  },
  {
    name: 'Express',
    group: 'Backend',
    desc: 'Modular middleware pipelines, JWT auth, and schema validation.',
    projects: [{ title: 'Library Management System', slug: 'library', href: '/projects?project=library' }],
    level: 'Production',
    x: -0.45,
    y: 0.5,
    z: 0.45,
  },
  {
    name: 'MongoDB',
    group: 'Backend',
    desc: 'Compound indexing and atomic document transactions.',
    projects: [{ title: 'Library Management System', slug: 'library', href: '/projects?project=library' }],
    level: 'Production',
    x: -0.45,
    y: 0.75,
    z: -0.4,
  },
  {
    name: 'PostgreSQL',
    group: 'Backend',
    desc: 'Relational schema design and indexed analytical queries.',
    projects: [{ title: 'Blog Application', slug: 'blog', href: '/projects?project=blog' }],
    level: 'Production',
    x: 0.5,
    y: 0.65,
    z: -0.5,
  },
  {
    name: 'scikit-learn',
    group: 'ML',
    desc: 'Feature pipelines, cross-validation, and risk classification models.',
    projects: [{ title: 'Insurance Risk Analytics', slug: 'insurance', href: '/projects?project=insurance' }],
    level: 'Applied ML',
    x: -0.35,
    y: -0.75,
    z: -0.2,
  },
  {
    name: 'XGBoost',
    group: 'ML',
    desc: 'Gradient-boosted decision trees for tabular claim severity.',
    projects: [{ title: 'Insurance Risk Analytics', slug: 'insurance', href: '/projects?project=insurance' }],
    level: 'Applied ML',
    x: -0.1,
    y: -0.65,
    z: 0.5,
  },
  {
    name: 'Pandas',
    group: 'ML',
    desc: 'Vectorized data cleaning and actuarial feature engineering.',
    projects: [{ title: 'Insurance Risk Analytics', slug: 'insurance', href: '/projects?project=insurance' }],
    level: 'Applied ML',
    x: -0.65,
    y: -0.65,
    z: -0.45,
  },
  {
    name: 'Docker',
    group: 'Backend',
    desc: 'Reproducible containerized local and production environments.',
    projects: [
      { title: 'Library Management System', slug: 'library', href: '/projects?project=library' },
      { title: 'Project Tracker', slug: 'tracker', href: '/projects?project=tracker' },
    ],
    level: 'Production',
    x: 0.15,
    y: -0.6,
    z: -0.65,
  },
  {
    name: 'JavaScript',
    group: 'Languages',
    desc: 'Asynchronous browser runtimes, DOM APIs, and full-stack Node.js services.',
    projects: [
      { title: 'Library Management System', slug: 'library', href: '/projects?project=library' },
      { title: 'Project Tracker', slug: 'tracker', href: '/projects?project=tracker' },
    ],
    level: 'Production',
    x: 0.45,
    y: 0.25,
    z: 0.35,
  },
  {
    name: 'SQL',
    group: 'Languages',
    desc: 'Normalized relational schemas, window functions, and query optimization.',
    projects: [{ title: 'Blog Application', slug: 'blog', href: '/projects?project=blog' }],
    level: 'Production',
    x: 0.2,
    y: 0.78,
    z: -0.15,
  },
  {
    name: 'Git',
    group: 'Backend',
    desc: 'Branching workflows, code review, and reproducible release history across all repositories.',
    projects: [
      { title: 'Library Management System', slug: 'library', href: '/projects?project=library' },
      { title: 'Blog Application', slug: 'blog', href: '/projects?project=blog' },
    ],
    level: 'Production',
    x: -0.25,
    y: 0.1,
    z: -0.7,
  },
];

export const CONSTELLATION_EDGES: [number, number][] = [
  [0, 10],
  [0, 11],
  [0, 12],
  [0, 2],
  [0, 15],
  [1, 3],
  [1, 4],
  [1, 5],
  [1, 6],
  [3, 5],
  [3, 6],
  [3, 14],
  [4, 9],
  [6, 7],
  [7, 8],
  [6, 8],
  [6, 13],
  [6, 14],
  [7, 14],
  [9, 13],
  [9, 15],
  [10, 11],
  [10, 12],
  [3, 4],
  [13, 16],
  [1, 16],
];
