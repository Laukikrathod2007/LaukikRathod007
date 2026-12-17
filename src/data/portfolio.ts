export type ProjectCategory = 'all' | 'flagship' | 'ai-systems' | 'research' | 'hackathons' | 'solo';
export type ProjectTier = 'flagship' | 'more' | 'archive';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  /** Which part of the image to keep in view when cropped, e.g. 'top' or 'left top'. */
  position?: string;
}

export interface ProjectBenchmark {
  label: string;
  value: string;
  context?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  context: string;
  tier: ProjectTier;
  statusNote?: string;
  repoStatus?: string;
  oneLiner: string;
  description: string;
  categories: Exclude<ProjectCategory, 'all' | 'flagship'>[];
  diagramType:
    | 'drillwise'
    | 'paykavach'
    | 'inboxiq'
    | 'navcore'
    | 'certifypro'
    | 'sentinel'
    | 'smartresource'
    | 'anumaan'
    | 'campusconnect'
    | 'byherside';
  /**
   * YouTube demo link (watch, youtu.be or embed URL). When set, the project card
   * shows a "Play video" hover state and opens the video in a lightbox.
   */
  video?: string;
  /** Real product screenshots (served from /public/projects). First one is the cover. */
  screenshots?: ProjectScreenshot[];
  highlights: string[];
  deterministicNote?: string;
  knownLimits: string;
  benchmarks?: ProjectBenchmark[];
  stack: string[];
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  details: string[];
}

export interface TopHighlightItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  detail: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  focus: string;
  summary: string;
  artifact: string;
}

export interface AchievementItem {
  title: string;
  category: 'Winner' | 'Podium & Qualifier' | 'Open Source & Selection' | 'First Hackathon';
  detail: string;
}

export const PROFILE = {
  fullName: 'Laukik Kishor Rathod',
  displayName: 'Laukik Rathod',
  initials: 'LR',
  katakana: 'ラウキック',
  tagline: 'AI Engineer · Full-Stack Developer · Freelancer',
  oneLiner: 'I build AI systems that ship, and I publish where they break.',
  bio: 'AI engineer from Pune and B.Tech IT student at JSPM RSCOE. I build multilingual RAG, agent workflows and full-stack AI apps, and I take on freelance projects.',
  aboutParagraphs: [
    'I planned to become a doctor and started B.Tech IT in Aug 2024 not knowing what a variable was. Daily DSA practice across four competitive judges taught me to break a problem down before touching the keyboard.',
    'I taught myself one build at a time, and now I build multilingual RAG, agent workflows and audit tooling, and publish their limits along with the results.',
  ],
  location: 'Pune, India',
  locationNote: 'Pune is home, where it all started.',
  education: {
    degree: 'B.Tech in Information Technology',
    institution: 'JSPM Rajarshi Shahu College of Engineering (JSPM RSCOE)',
    gradYear: 'Class of 2028',
    cgpa: '8.58',
    period: 'Aug 2024 – May 2028',
    coursework: [
      'Data Structures',
      'Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Object-Oriented Programming',
    ],
  },
  availability:
    'Open to full-time AI/ML roles, internships and freelance projects. Remote or on-site.',
  links: {
    email: 'rathodlaukik184@gmail.com',
    github: 'https://github.com/Laukikrathod2007',
    githubHandle: 'github.com/Laukikrathod2007',
    linkedin: 'https://www.linkedin.com/in/laukik-rathod-182337311',
    linkedinNote: '6,500+ followers · 37K top post impressions',
    codolio: 'https://codolio.com/profile/Legend007',
    codolioHandle: 'codolio.com/profile/Legend007',
    huggingface: 'https://huggingface.co/Laukik007',
    huggingfaceHandle: 'Laukik007',
    googleDev: 'https://g.dev/laukikrathod007',
    googleDevHandle: 'g.dev/laukikrathod007',
    medium: 'https://medium.com/@Laukik_Rathod',
    mediumHandle: '@Laukik_Rathod',
    x: 'https://x.com/RathodLaukikoo7',
    xHandle: '@RathodLaukikoo7',
    /** Public resume URL (PDF or Drive link). */
    resume: '/Laukik-Rathod-Resume.pdf',
  },
} as const;

export const KEY_PROOF_METRICS = [
  { label: 'National hackathon & coding contest wins', value: '8+ National' },
  { label: '’25 Super Contributor · open source', value: 'Hacktoberfest' },
  { label: 'ICPC India Prelims · Asia West onsite qualifier', value: 'Rank 175' },
  { label: 'DSA problems solved across 4 judges', value: '750+' },
] as const;

export const STREET_STRIP_ITEMS = [
  'PUNE, INDIA',
  'ラウキック',
  'DRILLWISE · LIVE AT /APP & /DOCS',
  'PAYKAVACH · ≤ 15 MS DETERMINISTIC POLICY GATE',
  'INBOXIQ · 0.0% IMPORTANT MAIL HIDDEN',
  'CERTIFYPRO · IIT ROPAR 95% EFFORT SAVED',
  'ICPC ASIA WEST · RANK 175',
] as const;

// Only standalone honors live here now — ones with no Experience or Project card
// of their own (competition results, not roles or shipped builds). IIT Ropar,
// Infosys Springboard, SIH/DrillWise and NVIDIA 6G were removed because they
// duplicate EXPERIENCES and/or PROJECTS entries almost word-for-word; see
// ARCHIVED_TOP_HIGHLIGHTS below to restore them.
export const TOP_HIGHLIGHTS: TopHighlightItem[] = [
  {
    id: 'hl-data-axle',
    title: 'Winner, Data Axle National AI/ML Hackathon',
    organization: 'Data Axle',
    period: '1st Place',
    detail: '1st place among national engineering teams.',
  },
  {
    id: 'hl-icpc',
    title: 'ICPC Asia West 2026 Onsite Qualifier',
    organization: 'ICPC Asia West',
    period: 'Rank 175',
    detail: 'India Prelims Rank 175; qualified for the Asia West onsite regional.',
  },
];

// ARCHIVED — these duplicated EXPERIENCES (iit-ropar, infosys-springboard, nvidia-6g)
// and the DrillWise PROJECTS card almost verbatim. To restore any of them, move the
// entry back into TOP_HIGHLIGHTS above.
export const ARCHIVED_TOP_HIGHLIGHTS: TopHighlightItem[] = [
  {
    id: 'hl-iitropar',
    title: 'AI/ML Intern, VLED Lab, IIT Ropar',
    organization: 'VLED Lab, IIT Ropar',
    period: 'May–Aug 2026',
    detail: 'Built and shipped CertifyPro end to end on Render, issuing 500+ certificates with retries and cutting manual effort by 95%.',
  },
  {
    id: 'hl-infosys',
    title: 'AI Intern, Infosys Springboard',
    organization: 'Infosys Springboard',
    period: 'Aug 2026–Present',
    detail: 'Building a U-Net semantic segmentation model in PyTorch to isolate coronary arteries and detect stenosis.',
  },
  {
    id: 'hl-sih',
    title: 'Smart India Hackathon 2026 · DrillWise',
    organization: 'Oil India · PS 26121',
    period: '2026',
    detail: 'Cleared the institute round with DrillWise, an offset-well memory cockpit for Oil India.',
  },
  {
    id: 'hl-nvidia',
    title: 'Selected for NVIDIA 6G Program',
    organization: 'NVIDIA',
    period: '2026',
    detail: 'Selected for the NVIDIA 6G Program on AI-native wireless systems and GPU-accelerated workflows.',
  },
];

export interface ExperienceDetail {
  lead: string;
  emphasis?: string;
  tail?: string;
}

export interface RichExperienceItem extends ExperienceItem {
  isCurrent?: boolean;
  /** Tools used in this role, shown under the bullets. */
  tech?: string[];
  richDetails: ExperienceDetail[];
}

export const EXPERIENCES: RichExperienceItem[] = [
  {
    id: 'freelance',
    role: 'Freelance AI & Automation Developer',
    organization: 'Independent',
    period: '2026 – Present',
    location: 'Remote · India',
    isCurrent: true,
    summary: 'Building AI automations and full-stack AI apps for clients and real workflows.',
    details: [
      'Built 3+ client automation workflows with n8n, LLM APIs and Supabase for multi-step WhatsApp and email operations.',
      'Delivered a Marathi-speaking AI voice agent workflow (n8n, Gemini 2.5 Flash, Sarvam AI) for regional-language testing.',
      'Turned repeated client pain points into reusable automation templates.',
    ],
    richDetails: [
      { lead: 'Built ', emphasis: '3+ client automation workflows', tail: ' with n8n, LLM APIs and Supabase for multi-step WhatsApp and email operations.' },
      { lead: 'Delivered ', emphasis: 'a Marathi-speaking AI voice agent', tail: ' workflow (n8n, Gemini 2.5 Flash, Sarvam AI) for regional-language testing.' },
      { lead: 'Turned repeated client pain points into ', emphasis: 'reusable automation templates', tail: '.' },
    ],
    tech: ['Python', 'n8n', 'FastAPI', 'Gemini / OpenAI APIs', 'LangGraph', 'Supabase', 'WhatsApp API', 'Docker'],
  },
  {
    id: 'infosys-springboard',
    role: 'AI Intern',
    organization: 'Infosys Springboard',
    period: 'Aug 2026 – Present',
    location: 'Remote · India',
    isCurrent: true,
    summary: 'Mentor-led virtual internship on the AI track.',
    details: [
      'Selected for a mentor-led virtual internship covering ML fundamentals, deep learning and data preprocessing.',
      'Developing a U-Net / PyTorch segmentation pipeline that isolates coronary arteries and detects stenosis (group project).',
      'Completing structured Python and ML assignments and documenting model evaluation and preprocessing workflows.',
    ],
    richDetails: [
      { lead: 'Selected for a ', emphasis: 'mentor-led virtual internship', tail: ' covering ML fundamentals, deep learning and data preprocessing.' },
      { lead: 'Developing a ', emphasis: 'U-Net / PyTorch segmentation pipeline', tail: ' that isolates coronary arteries and detects stenosis (group project).' },
      { lead: 'Completing structured Python and ML assignments and ', emphasis: 'documenting model evaluation', tail: ' and preprocessing workflows.' },
    ],
    tech: ['Python', 'PyTorch', 'U-Net', 'NumPy', 'Pandas', 'OpenCV', 'Git'],
  },
  {
    id: 'iit-ropar',
    role: 'AI/ML Intern',
    organization: 'VLED Lab, IIT Ropar',
    period: 'May 2026 – Aug 2026',
    location: 'Remote',
    summary: 'Built and shipped CertifyPro, a certificate automation platform used at real events.',
    details: [
      'Built CertifyPro end to end with Python and FastAPI, generating 500+ PDFs through batch processing and SMTP workflows.',
      'Cut manual certificate work by 95% for real college events.',
      'Designed 3 SQLAlchemy models with Pydantic validation, Pandas CSV bulk import, and retry and error handling.',
      'Deployed on Render and iterated on the design through regular mentor reviews.',
    ],
    richDetails: [
      { lead: 'Built CertifyPro end to end with Python and FastAPI, generating ', emphasis: '500+ PDFs', tail: ' through batch processing and SMTP workflows.' },
      { lead: 'Cut manual certificate work by ', emphasis: '95%', tail: ' for real college events.' },
      { lead: 'Designed ', emphasis: '3 SQLAlchemy models', tail: ' with Pydantic validation, Pandas CSV bulk import, and retry and error handling.' },
      { lead: 'Deployed on ', emphasis: 'Render', tail: ' and iterated on the design through regular mentor reviews.' },
    ],
    tech: ['Python', 'FastAPI', 'Pandas', 'SQLAlchemy', 'Pydantic', 'SMTP', 'Render', 'Git'],
  },
  {
    id: 'nvidia-6g',
    role: '6G Developer Program Member',
    organization: 'NVIDIA 6G Developer Program',
    period: 'Dec 2026 – Present',
    location: 'Remote · India',
    isCurrent: true,
    summary: 'Approved into the NVIDIA 6G Developer Program.',
    details: [
      'Approved into the NVIDIA 6G Developer Program to explore AI-native wireless and edge infrastructure.',
      'Exploring Sionna and AI Aerial for AI-native 6G and edge workflows.',
    ],
    richDetails: [
      { lead: 'Approved into the ', emphasis: 'NVIDIA 6G Developer Program', tail: ' to explore AI-native wireless and edge infrastructure.' },
      { lead: 'Exploring ', emphasis: 'Sionna and AI Aerial', tail: ' for AI-native 6G and edge workflows.' },
    ],
    tech: ['NVIDIA Sionna', 'AI Aerial', 'Python', 'PyTorch'],
  },
  {
    id: 'gemini-ambassador',
    role: 'Gemini Student Ambassador',
    organization: 'Google Student Ambassadors India',
    period: 'May 2026 – Dec 2026',
    location: 'Remote · India',
    summary: 'Google Gemini Student Ambassador, 2026 cohort.',
    details: [
      'Selected for the 2026 Gemini Student Ambassador cohort through a multi-stage evaluation.',
      'Ran 5+ workshops for 100+ students on Gemini and practical GenAI.',
      'Covered prompt engineering, Gemini tooling and AI workflows for everyday student use cases.',
    ],
    richDetails: [
      { lead: 'Selected for the ', emphasis: '2026 Gemini Student Ambassador cohort', tail: ' through a multi-stage evaluation.' },
      { lead: 'Ran ', emphasis: '5+ workshops for 100+ students', tail: ' on Gemini and practical GenAI.' },
      { lead: 'Covered ', emphasis: 'prompt engineering, Gemini tooling and AI workflows', tail: ' for everyday student use cases.' },
    ],
    tech: ['Google Gemini', 'Google AI Studio', 'Prompt engineering', 'GenAI APIs'],
  },
  {
    id: 'osc-lead',
    role: 'Campus Lead',
    organization: 'Open Source Connect (OSCG) 2026',
    period: 'Dec 2025 – Jul 2026',
    location: 'Remote · Pune District',
    summary: 'Led campus open-source initiatives for the OSCG 2026 term.',
    details: [
      'Led campus open-source initiatives for the official OSCG 2026 term.',
      'Guided student contributors through Git and GitHub contribution workflows, from first issue to pull request.',
    ],
    richDetails: [
      { lead: 'Led campus open-source initiatives for ', emphasis: 'the official OSCG 2026 term', tail: '.' },
      { lead: 'Guided student contributors through ', emphasis: 'Git and GitHub contribution workflows', tail: ', from first issue to pull request.' },
    ],
    tech: ['Git', 'GitHub', 'Open source workflows', 'PR review'],
  },
  {
    id: 'gssoc-25',
    role: 'Open Source Contributor',
    organization: 'GirlScript Summer of Code (GSSoC \'25)',
    period: 'Aug 2025 – Oct 2025',
    location: 'Remote',
    summary: 'GSSoC \'25 contributor.',
    details: [
      'Selected as a GSSoC \'25 contributor in a global cohort of student developers.',
      'Collaborated on open-source repositories under mentorship, following PR and review workflows.',
    ],
    richDetails: [
      { lead: 'Selected as a ', emphasis: 'GSSoC \'25 contributor', tail: ' in a global cohort of student developers.' },
      { lead: 'Collaborated on open-source repositories under mentorship, following ', emphasis: 'PR and review workflows', tail: '.' },
    ],
    tech: ['Git', 'GitHub', 'Open source collaboration'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'certifypro',
    title: 'CertifyPro',
    role: 'AI/ML Intern · VLED Lab, IIT Ropar',
    context: 'Automated Certificate Pipeline · Used at Real Events',
    tier: 'flagship',
    oneLiner: 'Generated and emailed 500+ certificates with retries, cutting manual effort by 95%.',
    description:
      'Built end to end with FastAPI, SQLAlchemy, and pandas during the IIT Ropar VLED Lab internship and deployed on Render. Organizations request access, the owner approves them, and teams design a certificate, import recipients from CSV, Google Sheets, Google Forms or the API, then send. Every certificate is emailed as a PDF with its own QR code that anyone can verify.',
    categories: ['ai-systems'],
    diagramType: 'certifypro',
    video: '/projects/videos/certifypro-demo.mp4',
    screenshots: [
      {
        src: '/projects/certifypro-landing.webp',
        alt: 'CertifyPro landing page: certificates you can prove, with a request access button and the credentials API',
        caption: 'Landing · certificates you can prove',
        position: 'left center',
      },
      {
        src: '/projects/certifypro-design.webp',
        alt: 'CertifyPro design editor placing the recipient name on a certificate of achievement with a QR code',
        caption: 'Design · place the name, toggle fields',
        position: 'center',
      },
      {
        src: '/projects/certifypro-sources.webp',
        alt: 'CertifyPro integrations: Google Forms, Google Sheets, CSV and API all feed one certificate pipeline',
        caption: 'Forms, Sheets, CSV or API: one pipeline',
        position: 'left center',
      },
      {
        src: '/projects/certifypro-verify.webp',
        alt: 'CertifyPro organization overview with recipients, delivered, opened and claimed counts',
        caption: 'Overview · delivered, opened, claimed',
        position: 'left top',
      },
      {
        src: '/projects/certifypro-requests.webp',
        alt: 'CertifyPro owner console reviewing an organization access request',
        caption: 'Owner approves every access request',
        position: 'right top',
      },
    ],
    deterministicNote:
      'Retry queue and persistent per-recipient email audit log guarantee no silent drops or duplicate dispatches.',
    knownLimits:
      'Scoped to batch participant CSV ingestion, certificate rendering, and tracked SMTP dispatch; assumes organizer-verified attendee rosters.',
    highlights: [
      'Generated and emailed 500+ certificates across real events, cutting manual effort by 95%.',
      'Imports from CSV (with a dry run that flags duplicates and bad rows), Google Sheets, Google Forms or an idempotent API.',
      'Every certificate carries its own QR code and public verify page, and can be revoked or restored at any time.',
      'Tracks retries and keeps an audit log of every email attempt.',
    ],
    benchmarks: [
      { label: 'Certificates Sent', value: '500+' },
      { label: 'Effort Saved', value: '95%' },
      { label: 'Deployment', value: 'Render' },
    ],
    stack: ['FastAPI', 'SQLAlchemy', 'pandas', 'Render'],
    links: [{ label: 'GitHub (CertifyPro)', url: 'https://github.com/Laukikrathod2007/CertifyPro' }],
  },
  {
    id: 'drillwise',
    title: 'DrillWise',
    role: 'Team Midnight Ciphers',
    context: 'Smart India Hackathon 2026 · PS 26121, Oil India',
    tier: 'flagship',
    oneLiner: 'Offset-well memory for drilling engineers — live with exact source-page citations.',
    description:
      'Ranks nearby offset wells on 5 DORS factors, aligns geological intervals by formation, and backs every generated claim with an exact source report page citation across 14 ingested Equinor Volve documents.',
    categories: ['ai-systems', 'hackathons'],
    diagramType: 'drillwise',
    screenshots: [
      {
        src: '/projects/drillwise-story.webp',
        alt: 'DrillWise 3D story over Upper Assam terrain ranking offset wells by DORS relevance',
        caption: '3D story · offset wells ranked by relevance',
        position: 'left center',
      },
      {
        src: '/projects/drillwise-command-center.webp',
        alt: 'DrillWise NWIS Command Center showing well 15/9-F-12 with a moderate stuck-pipe risk directive and 4-pillar confidence scores',
        caption: 'Command Center · live well 15/9-F-12',
        position: 'left top',
      },
    ],
    highlights: [
      'Ranks nearby wells on 5 factors (DORS) and aligns intervals by geological formation.',
      'Every claim cites its exact source report page across 14 real Equinor Volve documents.',
      'Includes 15 cockpit pages and a 74-second real-time 3D subsurface story.',
    ],
    knownLimits:
      'The drilling events are a synthetic test set, and the rig telemetry is simulated.',
    benchmarks: [
      { label: 'Cockpit Pages', value: '15' },
      { label: 'Volve Docs Ingested', value: '14' },
      { label: '3D Story Runtime', value: '74 s' },
    ],
    stack: [
      'React',
      'TypeScript',
      'three.js',
      'Cesium',
      'Leaflet',
      'FastAPI',
      'scikit-learn',
      'XGBoost',
      'PostGIS',
      'pgvector',
      'Gemini',
    ],
    links: [
      { label: 'Live App (/app)', url: 'https://drillwise-three.vercel.app/app' },
      { label: 'Docs (/docs)', url: 'https://drillwise-three.vercel.app/docs' },
      { label: 'GitHub (SIH_121)', url: 'https://github.com/Laukikrathod2007/SIH_121' },
    ],
  },
  {
    id: 'paykavach',
    title: 'PayKavach',
    role: 'Team of 4',
    context: 'Real-Time UPI Fraud Prevention',
    tier: 'flagship',
    oneLiner: 'Stops UPI scams in ≤ 15 ms before the PIN screen — LLM never makes the verdict.',
    description:
      'Sits between the payment app and the NPCI / bank switch, before money moves. Tier 1 LightGBM scores 114 features in ≤ 15 ms; Tier 2 runs three LangGraph agents (Intent, Transaction, Recipient) in parallel; Tier 3 voice and video guardians step in for coercion such as digital-arrest scams. A deterministic policy gate makes the final verdict, so clean payments (99.5%) pass with zero friction.',
    categories: ['ai-systems', 'hackathons'],
    diagramType: 'paykavach',
    video: '/projects/videos/paykavach-trailer.mp4',
    screenshots: [
      {
        src: '/projects/paykavach-landing.webp',
        alt: 'PayKavach landing page: autonomous defense built for real-time payment networks',
        caption: 'Landing · autonomous defense for real-time payments',
        position: 'left center',
      },
      {
        src: '/projects/paykavach-lightgbm.webp',
        alt: 'PayKavach Tier 1: LightGBM scores 114 features in 15 ms or less with a 99.5% instant clear rate',
        caption: 'Tier 1 · LightGBM, 114 features, ≤ 15 ms',
        position: 'left center',
      },
      {
        src: '/projects/paykavach-agents.webp',
        alt: 'PayKavach Tier 2: Intent, Transaction and Recipient agents reach consensus in parallel',
        caption: 'Tier 2 · three agents reach consensus',
        position: 'left center',
      },
      {
        src: '/projects/paykavach-soc.webp',
        alt: 'PayKavach SOC observability: 3D neural universe mule graph and live threat feed console',
        caption: 'SOC · 3D mule graph and live threat feed',
        position: 'center',
      },
      {
        src: '/projects/paykavach-audit.webp',
        alt: 'PayKavach tamper-evident SHA-256 audit chain with sealed verdicts',
        caption: 'Tamper-evident SHA-256 audit chain',
        position: 'left center',
      },
    ],
    deterministicNote:
      'A deterministic policy gate makes the final call, so the LLM never decides the verdict.',
    knownLimits:
      'Final verdicts sit strictly inside deterministic policy + LightGBM gates rather than an LLM; benchmarked against simulated UPI scam scenarios rather than live bank settlement traffic.',
    highlights: [
      'Reads 114 signals per transaction and runs 3 specialist agents in parallel.',
      'Decides in ≤ 15 ms before the user reaches the UPI PIN screen; clean payments (99.5%) pass with zero added friction.',
      'A Cognitive Dwell Gate pauses coerced payments to break the scammer\'s urgency (allow in 12 ms vs pause → block).',
      'SOC console with a 3D mule graph, live threat feed and a tamper-evident SHA-256 audit chain.',
    ],
    benchmarks: [
      { label: 'Decision Latency', value: '≤ 15 ms' },
      { label: 'Signals Analyzed', value: '114' },
      { label: 'Clean Pass Rate', value: '99.5%' },
    ],
    stack: [
      'React',
      'Vite',
      'three.js',
      'GSAP',
      'FastAPI',
      'LangGraph',
      'LightGBM',
      'Redis',
      'PostgreSQL',
      'Vapi AI',
      'TruGen AI',
      'Deepgram',
      'Docker',
    ],
    links: [{ label: 'GitHub (build2026)', url: 'https://github.com/Laukikrathod2007/build2026' }],
  },
  {
    id: 'inboxiq',
    title: 'InBoxIQ',
    role: 'Solo',
    context: 'Local-First Gmail Assistant',
    tier: 'flagship',
    oneLiner: 'Rebuilt from 57.6% false-hide rate down to 0.0% on 50 real emails with 100% precision.',
    description:
      'A local-first Gmail assistant that asks before it acts. Runs in dry-run mode by default where every action can be undone, validated by 63 CI tests.',
    categories: ['ai-systems', 'solo'],
    diagramType: 'inboxiq',
    screenshots: [
      {
        src: '/projects/inboxiq-landing.webp',
        alt: 'InBoxIQ landing page: the reversible inbox firewall, sorting mail into Needs you, Review and Hidden today',
        caption: 'Landing · the reversible inbox firewall',
        position: 'top',
      },
      {
        src: '/projects/inboxiq-needs-you.webp',
        alt: 'InBoxIQ Needs You view with a human-verification queue of low-confidence emails and Approve, Snooze and Ignore actions',
        caption: 'Needs You · human-verification queue',
        position: 'left top',
      },
    ],
    deterministicNote:
      'Runs in dry-run mode by default; every action requires explicit approval, is fully reversible, and is verified by 63 CI tests.',
    knownLimits:
      'Evaluation measured on 50 real inbox emails from my own account; dry-run mode blocks unconfirmed mutations by design.',
    highlights: [
      'First version hid 57.6% of important mail; after rebuild it hides 0.0% on the same 50 real emails.',
      '100% precision on what it hides, backed by 63 passing CI tests.',
      'Dry-run mode by default with full per-action undo history.',
    ],
    benchmarks: [
      { label: 'Important Mail Hidden', value: '0.0%', context: 'down from 57.6%' },
      { label: 'Hide Precision', value: '100%' },
      { label: 'CI Tests', value: '63' },
    ],
    stack: [
      'FastAPI',
      'LangGraph',
      'Ollama',
      'React 19',
      'Tailwind v4',
      'SQLite',
      'Gmail API',
      'PyMuPDF',
      'Pyodide',
    ],
    links: [
      { label: 'Hugging Face Space', url: 'https://huggingface.co/spaces/Laukik007/inboxiq' },
      { label: 'GitHub (InBoxAI--Final)', url: 'https://github.com/Laukikrathod2007/InBoxAI--Final' },
    ],
  },
  {
    id: 'navcore',
    title: 'NavCore',
    role: 'Solo Research',
    context: 'Offline Multilingual Hospital Navigation',
    tier: 'flagship',
    oneLiner: 'Offline multilingual hospital navigation with a deterministic route.',
    description:
      'Finds a hospital department from a Hindi, Marathi or English question and computes the route on a hospital graph. The LLM only rewords the result.',
    categories: ['research', 'ai-systems', 'solo'],
    diagramType: 'navcore',
    screenshots: [
      {
        src: '/projects/navcore-kiosk.webp',
        alt: 'NavCore Kiosk in Hindi mode routing a visitor from the main entrance to Cardiology, room 312 on floor 3, with an interactive floor map',
        caption: 'Kiosk · Hinglish route to Cardiology, Rm 312',
        position: 'left top',
      },
    ],
    deterministicNote: 'The route is computed on a graph; the LLM only rewords it.',
    knownLimits: 'Research prototype. Departments outside the hospital graph are not routed.',
    highlights: [
      'Works offline on CPU.',
      'Handles English, Hindi, Marathi and mixed-language questions.',
    ],
    benchmarks: [
      { label: 'Destination Accuracy', value: '76%', context: 'vs 39% keyword' },
    ],
    stack: [
      'FastAPI',
      'LangGraph',
      'Qdrant',
      'NetworkX',
      'multilingual-e5-small',
      'Whisper',
      'Ollama',
      'Next.js',
    ],
    links: [{ label: 'GitHub (NavCore)', url: 'https://github.com/Laukikrathod2007/NavCore' }],
  },
  {
    id: 'sentinel',
    title: 'SENTINEL',
    role: 'Solo',
    context: 'Tech for Tomorrow 2026 · IEEE Computer Society Hackathon, Pune',
    tier: 'more',
    repoStatus: 'Private repository',
    oneLiner: 'Public-interest audit workspace that makes scholarship and welfare decisions easier to question.',
    description:
      'A workspace for examining automated decisions and organizing human-reviewed next steps for college scholarship teams, NGOs and community help desks, in English, Marathi and Hindi. A React + TypeScript auditor workspace talks to local FastAPI audit services (5 audit modules, a red-team module and a from-scratch Rényi DP accountant). Reports are Ed25519-signed into a SHA-256 hash chain with a Merkle root, and a human reviewer decides what the findings mean.',
    categories: ['research', 'ai-systems', 'solo', 'hackathons'],
    diagramType: 'sentinel',
    video: '/projects/videos/sentinel-demo.mp4',
    screenshots: [
      {
        src: '/projects/sentinel-landing.webp',
        alt: 'SENTINEL landing page: make scholarship and welfare decisions easier to question',
        caption: 'Public-interest audit workspace',
        position: 'center top',
      },
      {
        src: '/projects/sentinel-workflow.webp',
        alt: 'SENTINEL workflow: React auditor workspace connected to local FastAPI audit services',
        caption: 'Auditor workspace → local audit services',
        position: 'left top',
      },
      {
        src: '/projects/sentinel-probe.webp',
        alt: 'SENTINEL controlled tests: clean control shows 0 flags, known-flawed control shows 3 of 3 planted signals',
        caption: 'Controlled tests · 0 flags vs 3 / 3',
        position: 'center',
      },
      {
        src: '/projects/sentinel-seal.webp',
        alt: 'SENTINEL tamper-evident report with SHA-256 digest, Merkle root and Ed25519 signature',
        caption: 'Seal the report · keep interpretation human',
        position: 'left center',
      },
      {
        src: '/projects/sentinel-folders.webp',
        alt: 'SENTINEL folder map: frontend, backend audit services and tests',
        caption: 'Frontend · audit services · evidence ledger',
        position: 'left top',
      },
    ],
    deterministicNote:
      'Cryptographic integrity via Ed25519 signatures, SHA-256 hash chains, Merkle roots, and a from-scratch Rényi DP accountant.',
    knownLimits:
      'The demo runs locally with controlled synthetic examples and is not connected to MahaDBT, college scholarship systems, or Aaple Sarkar / e-Seva centres. Models are probed only as black boxes; the source repository is private.',
    highlights: [
      'Controlled tests: a clean control returns 0 flags and a known-flawed control catches 3 / 3 planted signals.',
      '5 audit modules plus a red-team module across 28 source files.',
      '87 passing tests verifying audit invariants and cryptographic ledger integrity.',
      'Ed25519-signed SHA-256 hash chain with Merkle root and custom Rényi DP accountant.',
    ],
    benchmarks: [
      { label: 'Passing Tests', value: '87' },
      { label: 'Audit + Red-Team', value: '5 + 1' },
      { label: 'Source Files', value: '28' },
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'Ed25519', 'SHA-256', 'Merkle Root', 'Rényi DP'],
    links: [],
  },
  {
    id: 'smartresource',
    title: 'SmartResource',
    role: 'Solo',
    context: 'Disaster Response Triage & Dispatch',
    tier: 'more',
    oneLiner: '6-step triage across web, WhatsApp & voice with automatic volunteer hand-over.',
    description:
      'Multi-channel disaster intake and volunteer dispatch platform. Incoming requests across web, WhatsApp, and voice enter a 6-step pipeline that automatically hands over tasks when a volunteer does not answer.',
    categories: ['ai-systems', 'solo'],
    diagramType: 'smartresource',
    screenshots: [
      {
        src: '/projects/smartresource-landing.webp',
        alt: 'SmartResource landing page with a living 3D architecture tree of the triage and dispatch pipeline',
        caption: 'Landing · living 3D architecture tree',
        position: 'left top',
      },
      {
        src: '/projects/smartresource-map.webp',
        alt: 'SmartResource console Map View plotting a critical community need and seven field volunteers across Mumbai',
        caption: 'Console · Map View with volunteers',
        position: 'left top',
      },
    ],
    knownLimits:
      'Pilot currently in preparation with a partner NGO; real field emergency dispatch traffic has not yet run live.',
    highlights: [
      'Ingests requests from web, WhatsApp, and voice through a 6-step pipeline.',
      'Automatic escalation and hand-over when an assigned volunteer is unresponsive.',
      'Pilot currently being prepared with a partner NGO.',
    ],
    benchmarks: [
      { label: 'Triage Pipeline', value: '6 Steps' },
      { label: 'Channels', value: '3' },
      { label: 'Status', value: 'NGO Pilot Prep' },
    ],
    stack: ['React', 'Node.js', 'Express', 'WebSocket', 'Firebase', 'Gemini', 'Twilio', 'Docker'],
    links: [
      {
        label: 'GitHub (Smart_Resource_Allocation)',
        url: 'https://github.com/Laukikrathod2007/Smart_Resource_Allocation',
      },
    ],
  },
  {
    id: 'anumaan',
    title: 'ANUMAAN',
    role: 'With Aayush Deshpande · Team Maverick',
    context: 'SIH 2026 · PS 26054, DRDO',
    tier: 'more',
    oneLiner: 'Digital twin & 20 Hz health monitor for UAV engines — zero LLM in diagnosis.',
    description:
      'Real-time UAV engine digital twin and health monitor built for DRDO problem statement PS 26054. Tracks 8 DRDO fault modes over 20 Hz telemetry with strictly deterministic diagnostics.',
    categories: ['ai-systems', 'hackathons'],
    diagramType: 'anumaan',
    screenshots: [
      {
        src: '/projects/anumaan-landing.webp',
        alt: 'ANUMAAN landing page: a dramatised simulated sortie with an oil pressure gauge, headline a redline speaks last',
        caption: 'Landing · a redline speaks last',
        position: 'left center',
      },
    ],
    deterministicNote: 'Uses zero LLM in the safety-critical fault diagnosis path.',
    knownLimits:
      'Built around 8 defined DRDO fault signatures at 20 Hz using test telemetry rather than deployed flight airframes.',
    highlights: [
      'Covers 8 DRDO UAV engine fault modes.',
      'Streams 20 Hz engine telemetry into a digital twin monitor.',
      'Zero LLM involvement in fault classification.',
    ],
    benchmarks: [
      { label: 'Telemetry Rate', value: '20 Hz' },
      { label: 'DRDO Fault Modes', value: '8' },
      { label: 'LLM in Diagnosis', value: '0%' },
    ],
    stack: ['Digital Twin', '20 Hz Telemetry', 'Deterministic Diagnostics'],
    links: [
      { label: 'GitHub (Team Maverick)', url: 'https://github.com/Aayush-Deshpande/Maverick' },
    ],
  },
  {
    id: 'campus-connect',
    title: 'Campus Connect',
    role: 'Builder',
    context: 'Archive · In Progress',
    tier: 'archive',
    statusNote: 'In progress',
    oneLiner: 'Flutter and Firebase app for student clubs and events with per-event capacity.',
    description:
      'Mobile platform built with Flutter and Firebase to manage university clubs, schedules, and strict per-event registration capacity.',
    categories: ['solo'],
    diagramType: 'campusconnect',
    knownLimits: 'Still in active development; campus-wide rollout not launched yet.',
    highlights: [
      'Club discovery and event scheduling with per-event capacity enforcement.',
      'Currently in active development.',
    ],
    stack: ['Flutter', 'Firebase'],
    links: [
      { label: 'GitHub (Campus-Connect-)', url: 'https://github.com/Laukikrathod2007/Campus-Connect-' },
    ],
  },
  {
    id: 'byherside',
    title: 'ByHerSide',
    role: 'Builder',
    context: "IEEE Ideathon 2026 · Women's Safety Track",
    tier: 'archive',
    oneLiner:
      'Sensor-based passive distress detection with tamper-evident evidence capture and default privacy protection.',
    description:
      '"Accountability in seconds. Privacy by default." Sensor-based passive distress detection built with Vite and TypeScript (MIT License) for the IEEE Ideathon 2026 Women\'s Safety Track, combining tamper-evident evidence capture with default privacy protection.',
    categories: ['ai-systems'],
    diagramType: 'byherside',
    knownLimits:
      'Built for the IEEE Ideathon 2026 Women\'s Safety Track; dedicated evaluation benchmarks and field-scale validation are not yet published.',
    highlights: [
      'Sensor-based passive distress detection for the IEEE Ideathon 2026 Women\'s Safety Track.',
      'Tamper-evident evidence capture for rapid accountability.',
      'Privacy by default — "Accountability in seconds. Privacy by default." (MIT License).',
    ],
    stack: ['Vite', 'TypeScript', 'MIT License'],
    links: [
      { label: 'Live Demo', url: 'https://byherside.vercel.app/' },
      { label: 'GitHub (ByHerSide)', url: 'https://github.com/Laukikrathod2007/ByHerSide' },
    ],
  },
];

export const OTHER_BUILDS = [
  {
    title: 'WhatsApp AI Agent',
    detail: 'Conversational WhatsApp automation pipeline.',
    stack: 'Twilio · Gemini · Whisper',
  },
  {
    title: 'FedNeMo',
    detail: 'Federated LoRA fine-tuning on medical text, built with Aayush Deshpande.',
    stack: 'Federated Learning · LoRA · Medical NLP',
  },
  {
    title: 'Coronary Segmentation',
    detail: 'U-Net in PyTorch isolating coronary arteries and detecting stenosis for Infosys Springboard.',
    stack: 'PyTorch · U-Net · Medical Imaging',
  },
] as const;

export const HOW_I_WORK_PRINCIPLES = [
  'Start with a baseline, then go find where it breaks.',
  'Never let the LLM make the final call; a deterministic layer decides.',
  'Publish the known limits next to the results.',
] as const;

export const NAVCORE_METHOD_STEPS = [
  { step: '01', title: 'Find the real user', detail: 'Start from actual constraints, dialects, and failure modes.' },
  { step: '02', title: 'Measure a baseline', detail: 'Benchmark simple keyword or heuristic baselines before adding AI.' },
  { step: '03', title: 'Split the problem', detail: 'Separate retrieval, routing, policy checks, and language rendering.' },
  { step: '04', title: 'Fence the LLM', detail: 'Keep verdicts, routes, and diagnoses inside deterministic code.' },
  { step: '05', title: 'Benchmark it', detail: 'Test across languages, edge cases, CPU latency, and real inputs.' },
  { step: '06', title: 'Publish the limits', detail: 'Document synthetic gaps, false positives, and remaining failure modes.' },
] as const;

export const CURRENT_RESEARCH: ResearchItem[] = [
  {
    id: 'agent-workflow-security',
    title: 'Agent Workflow Security',
    focus: 'Static Analysis & Tool-Call Linting',
    summary:
      'Studying how often public n8n AI workflows let untrusted input reach tools that take actions.',
    artifact: 'Building a linter that flags unsafe untrusted-input-to-action-tool patterns.',
  },
  {
    id: 'marathi-voice-agents',
    title: 'Marathi Voice Agents',
    focus: 'Dialect Speech Robustness',
    summary:
      'Investigating where voice agents break on Marathi dialect speech across real-world acoustic and phonetic variations.',
    artifact: 'Focused error taxonomy on names, numbers, and dates.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Data Axle National AI/ML Hackathon (LogicLoop 2026)',
    category: 'Winner',
    detail: '1st place among national engineering teams in the coding and build competition.',
  },
  {
    title: 'ICPC Asia West 2026',
    category: 'Winner',
    detail: 'Rank 1 in college; India Prelims Rank 175 and qualified for the Asia West onsite regional.',
  },
  {
    title: 'DCN Hackathon',
    category: 'Winner',
    detail: '1st place.',
  },
  {
    title: 'Abhudaya',
    category: 'Winner',
    detail: '1st place in the coding competition.',
  },
  {
    title: 'Model X',
    category: 'Winner',
    detail: 'Won the Model X competition as a solo entrant.',
  },
  {
    title: 'SDG Poster Making Competition',
    category: 'Winner',
    detail: 'Won the SDG poster making competition as a solo entrant.',
  },
  {
    title: 'Tech Manthan',
    category: 'Winner',
    detail: '2nd runner-up.',
  },
  {
    title: 'Hacktoberfest 2025',
    category: 'Winner',
    detail: 'Recognized as a Super Contributor, then selected as Campus Lead for Open Source Connect 2026.',
  },
  {
    title: 'Kurukshetra 2.0',
    category: 'Podium & Qualifier',
    detail: 'Finalist.',
  },
  {
    title: 'OpenAI Buildathon',
    category: 'Podium & Qualifier',
    detail: 'Qualified for the regional round.',
  },
  {
    title: 'Smart India Hackathon 2026',
    category: 'Podium & Qualifier',
    detail: 'Cleared the institute round for two problem statements: PS 26121 (Oil India) and PS 26054 (DRDO).',
  },
  {
    title: 'NVIDIA 6G Program',
    category: 'Open Source & Selection',
    detail: 'Approved for the NVIDIA 6G Developer Program on AI-native wireless systems and GPU-accelerated workflows.',
  },
  {
    title: 'Techneeti (18–19 Aug 2025)',
    category: 'First Hackathon',
    detail: 'Top 10 teams at my first-ever hackathon.',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages',
    items: ['Python', 'TypeScript', 'C++'],
  },
  {
    category: 'AI & ML',
    items: [
      'LangGraph',
      'LangChain',
      'PyTorch',
      'scikit-learn',
      'LightGBM',
      'XGBoost',
      'Ollama',
      'Qdrant',
      'Whisper',
      'Gemini',
    ],
  },
  {
    category: 'Backend',
    items: ['FastAPI', 'PostgreSQL', 'Redis', 'SQLAlchemy'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'three.js'],
  },
  {
    category: 'DevOps',
    items: ['Docker', 'Render', 'Vercel'],
  },
] as const;

export const COMPETITIVE_PROGRAMMING = {
  totalSolved: '750+',
  leetcodeSolved: '350+',
  otherJudgesSolved: '150+',
  platforms: ['LeetCode', 'Codeforces', 'CodeChef', 'AtCoder'],
  icpcTeam: 'Team Midnight Ciphers',
  icpcRank: '175',
  icpcContext: 'ICPC India Prelims · Asia West 2026 Onsite Qualifier',
} as const;

export interface JudgeProfileTab {
  id: 'overview' | 'leetcode' | 'codeforces' | 'codechef' | 'atcoder';
  label: string;
  shortCode: string;
  accentColor: string;
  headlineMetric: { label: string; value: string };
  metrics: readonly { label: string; value: string }[];
  note: string;
}

export const CP_JUDGE_PROFILES: JudgeProfileTab[] = [
  {
    id: 'overview',
    label: 'All 4 Judges',
    shortCode: 'ALL',
    accentColor: '#E82C20',
    headlineMetric: { label: 'Verified Problems Solved', value: '750+' },
    metrics: [
      { label: 'Verified Total', value: '750+' },
      { label: 'LeetCode Share', value: '350+' },
      { label: 'ICPC India Prelims', value: 'Rank 175' },
      { label: 'ICPC Team', value: 'Midnight Ciphers' },
    ],
    note: 'Daily DSA started in 2025 after switching from pre-med with zero coding background. Aggregated via Codolio (Legend007).',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    shortCode: 'LC',
    accentColor: '#E82C20',
    headlineMetric: { label: 'LeetCode Solved', value: '350+' },
    metrics: [
      { label: 'Solved on LeetCode', value: '350+' },
      { label: 'Total Tracked Share', value: '~70%' },
      { label: 'Core Focus', value: 'DP & Graphs' },
      { label: 'Cadence', value: 'Daily since 2025' },
    ],
    note: 'Primary daily training ground for trees, graphs, sliding window, and dynamic programming discipline.',
  },
  {
    id: 'codeforces',
    label: 'Codeforces',
    shortCode: 'CF',
    accentColor: '#0E0E0F',
    headlineMetric: { label: 'ICPC Preparation', value: 'Rank 175' },
    metrics: [
      { label: 'Asia West Qualifier', value: 'Onsite 2026' },
      { label: 'India Prelims', value: 'Rank 175' },
      { label: 'Primary Language', value: 'C++ / STL' },
      { label: 'Team Squad', value: 'Midnight Ciphers' },
    ],
    note: 'Timed virtual contests and ICPC team problem-splitting drills.',
  },
  {
    id: 'codechef',
    label: 'CodeChef',
    shortCode: 'CC',
    accentColor: '#525256',
    headlineMetric: { label: 'Multi-Judge Ledger', value: 'Active' },
    metrics: [
      { label: 'Combined CF/CC/AC', value: '150+' },
      { label: 'Contest Format', value: 'Timed Contests' },
      { label: 'Focus Areas', value: 'Math & Greedy' },
      { label: 'Profile Sync', value: 'Codolio' },
    ],
    note: 'Rapid debugging under short contest clocks alongside constructive math and prefix-sum practice.',
  },
  {
    id: 'atcoder',
    label: 'AtCoder',
    shortCode: 'AC',
    accentColor: '#8E8E93',
    headlineMetric: { label: 'Build & Code Win', value: 'LogicLoop #1' },
    metrics: [
      { label: 'Combined CF/CC/AC', value: '150+' },
      { label: 'LogicLoop 2026', value: '1st Place' },
      { label: 'Focus Areas', value: 'Clean State DP' },
      { label: 'Profile Sync', value: 'Codolio' },
    ],
    note: 'Clean mathematical problem decomposition before touching the keyboard — carried directly into system architecture.',
  },
];

export const STORY_MILESTONES = [
  { date: 'Pre-Aug 2024', label: 'Pre-Med Plan', detail: 'Originally planned to become a doctor.' },
  { date: 'Aug 2024', label: 'Day Zero', detail: 'Joined B.Tech IT not knowing what a variable was.' },
  { date: '2025', label: 'Daily DSA', detail: '750+ problems across 4 judges + Hacktoberfest Super Contributor.' },
  { date: '2026', label: 'Lead & Ship', detail: 'IIT Ropar VLED Lab, 8+ wins, SIH DrillWise, ICPC Rank 175.' },
  { date: 'Next', label: 'Wherever Hard Problems Are', detail: 'Remote or on-site globally — Tokyo would be a bonus.' },
] as const;

export type PersonalCategory = 'all' | 'music' | 'sports' | 'mindset' | 'travel';

export interface PersonalSpaceCard {
  id: string;
  index: string;
  category: Exclude<PersonalCategory, 'all'>;
  area: string;
  eyebrow: string;
  headline: string;
  detail: string;
  tags: readonly string[];
}

export const PERSONAL_SPACE_CARDS: PersonalSpaceCard[] = [
  {
    id: 'music-guitar',
    index: '01',
    category: 'music',
    area: 'Music',
    eyebrow: 'Acoustic · Vocals',
    headline: 'Guitar & Singing',
    detail: 'When tests are green and the terminal closes, I pick up my guitar and sing to reset my ear and rhythm.',
    tags: ['Guitar', 'Vocals', 'Unplugged'],
  },
  {
    id: 'sports-telemetry',
    index: '02',
    category: 'sports',
    area: 'Football & Motorsport',
    eyebrow: 'Pitch · Track',
    headline: 'Real Madrid, F1 & MotoGP',
    detail:
      'Relentless competitive edge from Cristiano Ronaldo and Real Madrid, paired with precision apex craft from Max Verstappen (Red Bull) in Formula 1 and Marc Márquez in MotoGP.',
    tags: ['CR7 · Real Madrid', 'Verstappen · Red Bull', 'Marc Márquez'],
  },
  {
    id: 'mindset-anime',
    index: '03',
    category: 'mindset',
    area: 'Craft & Mindset',
    eyebrow: 'Zero Code · Iteration',
    headline: 'Black Clover & Blue Lock',
    detail:
      'Black Clover hits close because Asta started with zero magic — just like joining B.Tech IT in Aug 2024 with zero code. Blue Lock matches how I approach builds: improve every single match.',
    tags: ['Black Clover', 'Blue Lock', 'Day-Zero Grit'],
  },
  {
    id: 'travel-nihongo',
    index: '04',
    category: 'travel',
    area: 'Travel & 日本語',
    eyebrow: 'Goa · Konkan · Tokyo',
    headline: 'History, Coastlines & Japanese',
    detail:
      'Goa, the Konkan coast, and Lonavala are favorites around Pune — Tokyo is next. I love deep history, I am learning Japanese for the culture and philosophy of craft, and I write candid build notes on LinkedIn.',
    tags: ['Goa & Konkan', 'Lonavala', 'Target: Tokyo', '日本語'],
  },
];

export const NIHONGO_NOTES = [
  { jp: 'ラウキック', romaji: 'Raukikku', meaning: 'Laukik — my name written in Japanese katakana' },
  { jp: '一歩一歩', romaji: 'Ippo ippo', meaning: 'Step by step — how I went from zero variables to shipping AI' },
  { jp: '職人', romaji: 'Shokunin', meaning: 'Craftsperson — mastering tools and publishing honest limits' },
] as const;

export const PERSONAL_SIDE = [
  {
    area: 'Music',
    detail: 'I play guitar and sing.',
  },
  {
    area: 'Football & Motorsport',
    detail: 'Cristiano Ronaldo and Real Madrid. F1 (Max Verstappen & Red Bull) and MotoGP (Marc Márquez).',
  },
  {
    area: 'Craft & Mindset',
    detail:
      'Black Clover (starting with no magic, like starting with zero code) and Blue Lock (getting better every match).',
  },
  {
    area: 'Travel & Language',
    detail:
      'Goa, Konkan, and Lonavala — Tokyo is next. I love history, I am learning Japanese for the culture and idea of craft, and I write on LinkedIn about what I build and what broke.',
  },
] as const;

export interface Credential {
  title: string;
  issuer: string;
  /** Optional, e.g. 'Jan 2026'. Shown before the issuer when set. */
  date?: string;
  /** Optional public verification URL. Adds a "Verify" link when set. */
  verifyUrl?: string;
}

export const VERIFIED_CREDENTIALS: readonly Credential[] = [
  { title: 'Advanced Python Certificate', issuer: 'CodeChef' },
  { title: 'Advanced Python Programming', issuer: 'CodeChef' },
  { title: 'Deep Agents', issuer: 'LangChain Academy' },
  { title: '5-Star Rated in C++', issuer: 'HackerRank' },
  { title: 'Postman Student Expert', issuer: 'Postman' },
];

export const GLOBAL_COMMUNITIES = [
  {
    id: 'google-ambassador',
    status: 'Completed · 2026',
    active: false,
    organization: 'Google',
    orgKey: 'Google',
    role: 'Gemini Student Ambassador',
    summary: '5+ workshops on Gemini and GenAI for 100+ students in Pune.',
    linkLabel: 'g.dev',
    url: 'https://g.dev/laukikrathod007',
  },
  {
    id: 'open-source-connect',
    status: 'Completed · 2026',
    active: false,
    organization: 'Open Source Connect',
    orgKey: 'Open Source Connect',
    role: 'Campus Lead · Hacktoberfest Super Contributor',
    summary: 'Helped first-time contributors ship their first pull requests.',
    linkLabel: 'GitHub',
    url: 'https://github.com/Laukikrathod2007',
  },
  {
    id: 'nvidia-6g',
    status: 'Member · 2026',
    active: true,
    organization: 'NVIDIA',
    orgKey: 'NVIDIA',
    role: '6G Developer Program',
    summary: 'Exploring Sionna and AI Aerial for AI-native wireless.',
    linkLabel: 'LinkedIn',
    url: 'https://www.linkedin.com/in/laukik-rathod-182337311',
  },
  {
    id: 'ieee',
    status: 'Member',
    active: true,
    organization: 'IEEE',
    orgKey: 'IEEE',
    role: 'Member',
    summary: 'The professional association for engineering and technology.',
    linkLabel: 'ieee.org',
    url: 'https://www.ieee.org',
  },
] as const;

export interface FieldNote {
  id: string;
  title: string;
  date: string;
  topic: string;
  readTime: string;
  summary: string;
  paragraphs: readonly string[];
  takeaway: string;
}

export const FIELD_NOTES: FieldNote[] = [
  {
    id: 'day-zero-to-icpc',
    title: 'From Zero Variables in Aug 2024 to ICPC Rank 175',
    date: '2026',
    topic: 'Origin · DSA',
    readTime: '3 min read',
    summary:
      'What happens when you drop a pre-med plan in August 2024 and treat fundamentals like daily match practice.',
    paragraphs: [
      'Before engineering, I planned to become a doctor. Walking into B.Tech IT in August 2024 without knowing what a variable was forced a simple rule: stop comparing timelines and log every rep honestly.',
      'Instead of collecting tutorials, I tracked daily problems across LeetCode, Codeforces, CodeChef, and AtCoder — passing 750+ solved problems across 442 active days and qualifying for ICPC Asia West 2026 Onsite at Rank 175.',
      'The biggest lesson carries straight into software: write down the invariant before writing code, keep your feedback loops tight, and never skip the post-contest upsolve.',
    ],
    takeaway: 'Consistency beats early head starts when every failure becomes a logged rep.',
  },
  {
    id: 'zero-llm-authority',
    title: 'Why 0% LLM Authority Makes PayKavach Safer',
    date: '2026',
    topic: 'Safety · Systems',
    readTime: '4 min read',
    summary:
      'In real-time UPI fraud screening, letting a language model veto or approve transactions creates silent liability.',
    paragraphs: [
      'Most AI demos wrap an LLM around an action and hope prompt instructions hold up under adversarial pressure. During active screen-share scams or sudden amount spikes, probabilistic judgment is the wrong layer for the final verdict.',
      'In PayKavach, the language model has strictly 0% authority over ALLOW, CHALLENGE, or BLOCK decisions. Signals like unfamiliar payee status, active call/screen-share indicators, and amount anomalies evaluate inside a deterministic policy gate in milliseconds.',
      'Once the deterministic verdict locks, local inference only generates clear, multilingual human explanations so users understand why a payment paused — without ever altering the gate.',
    ],
    takeaway: 'Use deterministic rules for authority; reserve LLMs for structured synthesis and clarity.',
  },
  {
    id: 'publishing-known-limits',
    title: 'Shipping AI Systems and Publishing Where They Break',
    date: '2025',
    topic: 'Craft · 日本語',
    readTime: '3 min read',
    summary:
      'Why every project card in my portfolio lists what is simulated, bounded, or untested alongside what works.',
    paragraphs: [
      'Inspired by the Japanese craft idea of shokunin (職人), an engineering artifact is only trustworthy once you inspect its seams under load. Hiding synthetic datasets or hardware constraints behind polished screenshots slows everyone down.',
      'From DrillWise running on Equinor Volve drilling files to ANUMAAN monitoring UAV engine health at 20 Hz with deterministic diagnostics, publishing explicit known limits turns a hackathon build into a real engineering conversation.',
      'That same habit shows up in my build notes on LinkedIn — documenting retrieval edge cases, failed latencies, and fixes in the open so teams know exactly what they are inheriting.',
    ],
    takeaway: 'Honest failure modes earn more trust than inflated benchmark slides.',
  },
];

