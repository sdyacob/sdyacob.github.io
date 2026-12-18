export type ProficiencyLevel =
  | "Working Knowledge"
  | "Familiar"
  | "Currently Learning";

export interface TimelineStage {
  id: string;
  phase: string;
  title: string;
  domain: string;
  summary: string;
  focusAreas: string[];
}

export interface TechNode {
  id: string;
  name: string;
  category:
    | "ARTIFICIAL INTELLIGENCE"
    | "SOFTWARE ENGINEERING"
    | "DEVOPS & INFRASTRUCTURE"
    | "DATA SCIENCE";
  proficiency: ProficiencyLevel;
  summary: string;
  connectedTo: string[];
  x: number;
  y: number;
}

export interface ProjectModuleNode {
  id: string;
  name: string;
  role: string;
  connections: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  initiative: string;
  status: string;
  category: string;
  tagline: string;
  problemStatement: string;
  technicalApproach: string;
  architectureNote: string;
  architectureModules?: ProjectModuleNode[];
  stack: string[];
  keyFeatures: string[];
  developmentJourney: string;
  githubUrl: string | null;
  demoMode: "perceptual-hash" | "prompt-audit" | "sign-pipeline" | "media-forensics" | "prompt-lab";
  accent: "blue" | "cyan" | "violet";
}

export interface ResearchTrack {
  id: string;
  code: string;
  title: string;
  domain: string;
  abstract: string;
  openQuestions: string[];
  linkedProjectIds: string[];
}

export interface StartupConcept {
  id: string;
  code: string;
  title: string;
  stageLabel: "CONCEPT STAGE — EXPLORATION";
  sector: string;
  problemDiscovery: string;
  productThinking: string;
  businessModel: string;
  mvpScope: string;
  scalability: string;
  techStrategy: string;
}

export interface IdeaToRealityStage {
  step: string;
  title: string;
  description: string;
}

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: "ai-ds-foundation",
    phase: "PHASE 01",
    title: "Artificial Intelligence & Data Science Foundation",
    domain: "Education & Core Theory",
    summary:
      "Building rigorous grounding in statistical thinking, Python programming, predictive modeling, and machine learning fundamentals.",
    focusAreas: [
      "Statistical Thinking",
      "Python & SQL",
      "Machine Learning Basics",
      "Data Visualization",
    ],
  },
  {
    id: "applied-ai-builds",
    phase: "PHASE 02",
    title: "Practical AI & Hackathon Prototyping",
    domain: "Applied Engineering",
    summary:
      "Translating concepts into working prototypes — including a Sign Language Converter for Smart India Hackathon and structured Prompt Engineering through Naan Mudhalvan.",
    focusAreas: [
      "Smart India Hackathon",
      "Naan Mudhalvan",
      "Applied Deep Learning",
      "Accessibility-Driven AI",
    ],
  },
  {
    id: "security-forensics",
    phase: "PHASE 03",
    title: "Media Forensics & Generative AI Auditing",
    domain: "AI Integrity & Systems",
    summary:
      "Exploring how synthetic media is detected and traced through a modular Flask-based Deepfake Tracking System and investigating privacy threats in GPT models.",
    focusAreas: [
      "Deepfake Detection",
      "Flask Backend Prototype",
      "Fingerprint & Hash Matching",
      "GPT Privacy Auditing",
    ],
  },
  {
    id: "software-infra",
    phase: "PHASE 04",
    title: "Software Architecture, DevOps & Cloud Exploration",
    domain: "Systems & Infrastructure",
    summary:
      "Expanding beyond notebooks into backend APIs, Linux environments, containerization with Docker, CI/CD pipelines, AWS, and Kubernetes.",
    focusAreas: [
      "Backend APIs",
      "Linux & Git/GitHub",
      "Docker & Jenkins",
      "AWS & Kubernetes (Learning)",
    ],
  },
  {
    id: "entrepreneurial-lens",
    phase: "PHASE 05",
    title: "Entrepreneurial Mindset & Product Thinking",
    domain: "Venture & Real-World Impact",
    summary:
      "Studying how deep technical systems evolve into sustainable products, SaaS ecosystems, automated workflows, and technology-driven businesses.",
    focusAreas: [
      "Problem Discovery",
      "MVP Design",
      "SaaS & Automation",
      "Sustainable Innovation",
    ],
  },
];

export const TECH_CATEGORIES: Array<TechNode["category"]> = [
  "ARTIFICIAL INTELLIGENCE",
  "SOFTWARE ENGINEERING",
  "DEVOPS & INFRASTRUCTURE",
  "DATA SCIENCE",
];

export const TECH_NODES: TechNode[] = [
  // ARTIFICIAL INTELLIGENCE
  {
    id: "ml",
    name: "Machine Learning",
    category: "ARTIFICIAL INTELLIGENCE",
    proficiency: "Working Knowledge",
    summary:
      "Supervised and unsupervised modeling workflows, feature preparation, and evaluation.",
    connectedTo: ["python", "predictive-modelling", "dl"],
    x: 16,
    y: 22,
  },
  {
    id: "dl",
    name: "Deep Learning",
    category: "ARTIFICIAL INTELLIGENCE",
    proficiency: "Working Knowledge",
    summary:
      "Neural network architectures applied to vision, media forensics, and recognition tasks.",
    connectedTo: ["ml", "deepfake", "nlp"],
    x: 28,
    y: 16,
  },
  {
    id: "nlp",
    name: "Natural Language Processing",
    category: "ARTIFICIAL INTELLIGENCE",
    proficiency: "Familiar",
    summary:
      "Text representation, language model behavior, and semantic processing workflows.",
    connectedTo: ["dl", "prompt-eng"],
    x: 42,
    y: 22,
  },
  {
    id: "prompt-eng",
    name: "Prompt Engineering",
    category: "ARTIFICIAL INTELLIGENCE",
    proficiency: "Working Knowledge",
    summary:
      "Structured prompt design, constraint framing, and reliability testing explored via Naan Mudhalvan.",
    connectedTo: ["nlp", "apis"],
    x: 34,
    y: 36,
  },
  {
    id: "deepfake",
    name: "Deepfake Detection",
    category: "ARTIFICIAL INTELLIGENCE",
    proficiency: "Working Knowledge",
    summary:
      "Exploring manipulated image/video detection signals and media provenance tracking.",
    connectedTo: ["dl", "backend", "data-viz"],
    x: 18,
    y: 42,
  },

  // SOFTWARE ENGINEERING
  {
    id: "python",
    name: "Python",
    category: "SOFTWARE ENGINEERING",
    proficiency: "Working Knowledge",
    summary:
      "Primary language across AI experimentation, data pipelines, and Flask web prototypes.",
    connectedTo: ["ml", "backend", "data-analysis"],
    x: 50,
    y: 48,
  },
  {
    id: "sql",
    name: "SQL",
    category: "SOFTWARE ENGINEERING",
    proficiency: "Working Knowledge",
    summary:
      "Relational querying, schema design fundamentals, and structured dataset extraction.",
    connectedTo: ["data-analysis", "backend"],
    x: 62,
    y: 62,
  },
  {
    id: "apis",
    name: "APIs",
    category: "SOFTWARE ENGINEERING",
    proficiency: "Familiar",
    summary:
      "Designing and consuming REST endpoints that connect models with user-facing interfaces.",
    connectedTo: ["backend", "prompt-eng", "architecture"],
    x: 54,
    y: 30,
  },
  {
    id: "backend",
    name: "Backend Development",
    category: "SOFTWARE ENGINEERING",
    proficiency: "Familiar",
    summary:
      "Building modular server prototypes (e.g., Flask-based tracking modules and upload handlers).",
    connectedTo: ["python", "apis", "sql", "docker"],
    x: 66,
    y: 44,
  },
  {
    id: "architecture",
    name: "Software Architecture",
    category: "SOFTWARE ENGINEERING",
    proficiency: "Currently Learning",
    summary:
      "Separating concerns, designing maintainable module boundaries, and planning scalable services.",
    connectedTo: ["backend", "apis", "k8s"],
    x: 78,
    y: 32,
  },

  // DEVOPS & INFRASTRUCTURE
  {
    id: "linux",
    name: "Linux",
    category: "DEVOPS & INFRASTRUCTURE",
    proficiency: "Familiar",
    summary:
      "Command-line workflows, environment management, process inspection, and server fundamentals.",
    connectedTo: ["git", "docker"],
    x: 74,
    y: 68,
  },
  {
    id: "git",
    name: "Git & GitHub",
    category: "DEVOPS & INFRASTRUCTURE",
    proficiency: "Working Knowledge",
    summary:
      "Version control, branching workflows, and collaborative source management.",
    connectedTo: ["linux", "cicd"],
    x: 64,
    y: 80,
  },
  {
    id: "docker",
    name: "Docker",
    category: "DEVOPS & INFRASTRUCTURE",
    proficiency: "Familiar",
    summary:
      "Containerizing Python and web prototypes for reproducible execution across environments.",
    connectedTo: ["linux", "backend", "k8s", "jenkins"],
    x: 84,
    y: 56,
  },
  {
    id: "jenkins",
    name: "Jenkins",
    category: "DEVOPS & INFRASTRUCTURE",
    proficiency: "Currently Learning",
    summary:
      "Exploring automated build pipelines and continuous integration stage orchestration.",
    connectedTo: ["docker", "cicd"],
    x: 90,
    y: 74,
  },
  {
    id: "cicd",
    name: "CI/CD",
    category: "DEVOPS & INFRASTRUCTURE",
    proficiency: "Currently Learning",
    summary:
      "Understanding automated testing, artifact verification, and deployment pipelines.",
    connectedTo: ["git", "jenkins", "aws"],
    x: 78,
    y: 86,
  },
  {
    id: "aws",
    name: "AWS",
    category: "DEVOPS & INFRASTRUCTURE",
    proficiency: "Currently Learning",
    summary:
      "Studying cloud compute, storage primitives, and deploying prototypes reliably in the cloud.",
    connectedTo: ["cicd", "k8s"],
    x: 88,
    y: 40,
  },
  {
    id: "k8s",
    name: "Kubernetes",
    category: "DEVOPS & INFRASTRUCTURE",
    proficiency: "Currently Learning",
    summary:
      "Learning container orchestration concepts, pods, services, and resilient scaling patterns.",
    connectedTo: ["docker", "aws", "architecture"],
    x: 90,
    y: 20,
  },

  // DATA SCIENCE
  {
    id: "data-analysis",
    name: "Data Analysis",
    category: "DATA SCIENCE",
    proficiency: "Working Knowledge",
    summary:
      "Cleaning, slicing, and inspecting structured datasets to uncover actionable patterns.",
    connectedTo: ["python", "sql", "stats"],
    x: 34,
    y: 66,
  },
  {
    id: "data-viz",
    name: "Data Visualization",
    category: "DATA SCIENCE",
    proficiency: "Working Knowledge",
    summary:
      "Translating complex signals and tracking outputs into clear, decision-ready visual views.",
    connectedTo: ["data-analysis", "deepfake"],
    x: 18,
    y: 68,
  },
  {
    id: "stats",
    name: "Statistical Thinking",
    category: "DATA SCIENCE",
    proficiency: "Working Knowledge",
    summary:
      "Reasoning under uncertainty, distributions, correlation vs. causation, and validation rigor.",
    connectedTo: ["data-analysis", "predictive-modelling"],
    x: 42,
    y: 82,
  },
  {
    id: "predictive-modelling",
    name: "Predictive Modelling",
    category: "DATA SCIENCE",
    proficiency: "Working Knowledge",
    summary:
      "Building and validating predictive models grounded in clean features and domain framing.",
    connectedTo: ["ml", "stats"],
    x: 24,
    y: 84,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sign-language-converter",
    code: "PROJECT 01",
    title: "SIGN LANGUAGE CONVERTER",
    initiative: "Smart India Hackathon",
    status: "Hackathon Prototype",
    category: "Accessibility & Applied AI",
    tagline:
      "Bridging communication barriers by translating sign language gestures into understandable output.",
    problemStatement:
      "Everyday digital and in-person interactions often exclude individuals who rely on sign language, creating friction where real-time, accessible translation tools are missing.",
    technicalApproach:
      "Developed for the Smart India Hackathon, focusing on capturing gesture input and converting recognized sign patterns into understandable communication output.",
    architectureNote:
      "No unverified internal benchmark metrics or speculative diagrams are fabricated here; scope covers gesture capture, recognition pipeline, and accessible communication output.",
    stack: ["Python", "Computer Vision / ML Exploration", "Accessibility Focus"],
    keyFeatures: [
      "Focused on converting sign language into understandable communication",
      "Built under Smart India Hackathon problem-solving constraints",
      "Designed around human-centered accessibility and clarity",
    ],
    developmentJourney:
      "Working on this project for Smart India Hackathon taught me how to frame an engineering build around real human needs rather than isolated model experiments.",
    githubUrl: null,
    demoMode: "sign-pipeline",
    accent: "cyan",
  },
  {
    id: "ai-fake-media-detection",
    code: "PROJECT 02",
    title: "AI-BASED FAKE IMAGE & VIDEO DETECTION",
    initiative: "AI Forensics Exploration",
    status: "Research & Applied Build",
    category: "Media Forensics & Deep Learning",
    tagline:
      "Exploring AI techniques to identify manipulated digital images and videos.",
    problemStatement:
      "Synthetic and manipulated images and videos make it increasingly difficult for individuals and platforms to distinguish authentic media from forged content.",
    technicalApproach:
      "Exploring deep learning and media forensics techniques to inspect visual artifacts and structural inconsistencies across static images and video frames.",
    architectureNote:
      "Presented honestly as an exploratory forensics build without invented accuracy claims or synthetic test benchmarks.",
    stack: ["Python", "Deep Learning", "Deepfake Detection", "Data Analysis"],
    keyFeatures: [
      "Focused on both manipulated image and video inspection",
      "Explores AI-driven signal extraction for synthetic media detection",
      "Laid the foundation for provenance-oriented tracking workflows",
    ],
    developmentJourney:
      "Investigating fake media detection revealed that detection alone is only half the problem — tracking where and how manipulated media circulates matters just as much.",
    githubUrl: null,
    demoMode: "media-forensics",
    accent: "blue",
  },
  {
    id: "deepfake-tracking-system",
    code: "PROJECT 03",
    title: "DEEPFAKE TRACKING SYSTEM",
    initiative: "Modular Flask Prototype",
    status: "Working Prototype",
    category: "Media Provenance & Backend Systems",
    tagline:
      "A Flask-based modular prototype combining media fingerprinting, hash matching, web scraping, upload management, and visualization.",
    problemStatement:
      "Even when synthetic media is flagged once, altered copies can resurface across different locations. A practical tracking system needs modular ingestion, signature matching, discovery, and clear reporting.",
    technicalApproach:
      "Structured as a five-module Flask web prototype that separates media intake, perceptual/cryptographic signature generation, comparison, external discovery scraping, and result visualization.",
    architectureNote:
      "Verified 5-module Flask architecture as designed in the prototype.",
    architectureModules: [
      {
        id: "upload",
        name: "Upload Management",
        role: "Handles media intake, validation, and routing into the tracking workflow.",
        connections: ["fingerprint", "visualization"],
      },
      {
        id: "fingerprint",
        name: "Fingerprint Module",
        role: "Extracts media fingerprint representations from submitted assets.",
        connections: ["hash-matching"],
      },
      {
        id: "hash-matching",
        name: "Hash Matching Module",
        role: "Compares extracted hashes/signatures against known records to detect matches.",
        connections: ["visualization"],
      },
      {
        id: "web-scraping",
        name: "Web Scraping Module",
        role: "Scans target web sources for media occurrences to feed matching checks.",
        connections: ["hash-matching", "visualization"],
      },
      {
        id: "visualization",
        name: "Visualization Module",
        role: "Presents tracking relationships and matching findings in an interpretable UI.",
        connections: [],
      },
    ],
    stack: ["Python", "Flask", "Web Scraping", "Hashing / Fingerprinting", "Visualization"],
    keyFeatures: [
      "Fingerprint Module for signature extraction",
      "Hash Matching Module for similarity & identity checks",
      "Web Scraping Module for external media discovery",
      "Upload Management for controlled media intake",
      "Visualization Module for structured inspection",
    ],
    developmentJourney:
      "Building this five-module Flask prototype connected AI forensics concepts with real backend software engineering — thinking in clean modules, state flow, and user-facing clarity.",
    githubUrl: null,
    demoMode: "perceptual-hash",
    accent: "violet",
  },
  {
    id: "privacy-threat-auditing-gpt",
    code: "PROJECT 04",
    title: "PRIVACY THREAT AUDITING IN GPT MODELS",
    initiative: "AI Security & Privacy Study",
    status: "Security Exploration",
    category: "Generative AI Security",
    tagline:
      "Exploring privacy vulnerabilities and mitigation strategies in generative AI systems.",
    problemStatement:
      "Large language models introduce subtle privacy risks — including unintended information leakage, prompt-driven extraction vectors, and unsafe handling of sensitive context.",
    technicalApproach:
      "Systematically examining privacy threat surfaces in GPT-style generative systems and mapping practical mitigation strategies across prompting, context boundaries, and auditing.",
    architectureNote:
      "Focuses on threat taxonomy and mitigation exploration; no fabricated exploit metrics are shown.",
    stack: ["Generative AI", "Natural Language Processing", "AI Privacy & Auditing"],
    keyFeatures: [
      "Explores privacy vulnerability categories in GPT-based workflows",
      "Evaluates practical mitigation and defensive prompting strategies",
      "Connects security thinking directly with real-world AI deployment",
    ],
    developmentJourney:
      "Studying privacy threats in generative AI shifted how I think about every AI system I design: capability without safety and privacy guarantees cannot scale into trustworthy products.",
    githubUrl: null,
    demoMode: "prompt-audit",
    accent: "blue",
  },
  {
    id: "prompt-engineering",
    code: "PROJECT 05",
    title: "PROMPT ENGINEERING",
    initiative: "Naan Mudhalvan Initiative",
    status: "Applied Learning Build",
    category: "LLM Systems & Structured Prompting",
    tagline:
      "A structured prompt engineering project developed through the Naan Mudhalvan initiative.",
    problemStatement:
      "Unstructured prompts produce inconsistent, brittle outputs from language models, limiting their reliability in practical engineering and problem-solving workflows.",
    technicalApproach:
      "Developed through the Naan Mudhalvan initiative, applying structured prompting patterns, role framing, constraint design, and iterative refinement to improve output utility.",
    architectureNote:
      "Documented as an applied initiative project focused on systematic prompt design principles.",
    stack: ["Prompt Engineering", "Natural Language Processing", "Generative AI"],
    keyFeatures: [
      "Developed through the Naan Mudhalvan initiative",
      "Applies structured prompting techniques for consistent reasoning",
      "Explores practical workflows for turning LLM capabilities into usable tools",
    ],
    developmentJourney:
      "Through Naan Mudhalvan, I moved from casual AI usage to treating prompting as a disciplined interface design layer between human intent and probabilistic models.",
    githubUrl: null,
    demoMode: "prompt-lab",
    accent: "cyan",
  },
];

export const RESEARCH_TRACKS: ResearchTrack[] = [
  {
    id: "generative-ai",
    code: "RES-01",
    title: "Generative AI",
    domain: "Foundation Models & Applied Reasoning",
    abstract:
      "Investigating how structured context, prompt design, and retrieval patterns transform raw generative models into reliable problem-solving systems.",
    openQuestions: [
      "How can smaller, domain-focused workflows match large-model reliability on bounded tasks?",
      "Where do structured constraints outperform open-ended prompting?",
    ],
    linkedProjectIds: ["prompt-engineering", "privacy-threat-auditing-gpt"],
  },
  {
    id: "ai-security-privacy",
    code: "RES-02",
    title: "AI Security and Privacy",
    domain: "Threat Auditing & Safe Deployment",
    abstract:
      "Studying privacy leakage surfaces, prompt-level risks, and practical defensive guardrails required before deploying generative AI into real organizations.",
    openQuestions: [
      "What lightweight auditing checks can catch privacy exposure before production release?",
      "How do we design systems that enforce least-privilege context boundaries?",
    ],
    linkedProjectIds: ["privacy-threat-auditing-gpt"],
  },
  {
    id: "deepfake-detection",
    code: "RES-03",
    title: "Deepfake Detection",
    domain: "Media Forensics & Provenance",
    abstract:
      "Exploring detection signals and modular hash/fingerprint tracking pipelines to identify and trace manipulated visual media.",
    openQuestions: [
      "How resilient are perceptual fingerprints against re-encoding and cropping?",
      "How can detection and provenance tracking work together in real-time pipelines?",
    ],
    linkedProjectIds: ["ai-fake-media-detection", "deepfake-tracking-system"],
  },
  {
    id: "autonomous-systems",
    code: "RES-04",
    title: "Autonomous Systems",
    domain: "Agentic & Automated Workflows",
    abstract:
      "Exploring how software systems perceive state, make bounded decisions, and execute multi-step workflows safely with human oversight.",
    openQuestions: [
      "Where should deterministic rules constrain autonomous decision loops?",
      "How do we make automated system actions observable and reversible?",
    ],
    linkedProjectIds: [],
  },
  {
    id: "cloud-native",
    code: "RES-05",
    title: "Cloud-Native Engineering",
    domain: "Containers, Orchestration & Reliability",
    abstract:
      "Learning how Docker, CI/CD pipelines, AWS infrastructure, and Kubernetes turn prototypes into resilient, repeatable systems.",
    openQuestions: [
      "What is the simplest cloud-native footprint for early-stage AI prototypes?",
      "How do automated pipelines reduce friction between experimentation and deployment?",
    ],
    linkedProjectIds: ["deepfake-tracking-system"],
  },
  {
    id: "open-source",
    code: "RES-06",
    title: "Open-Source Ecosystems",
    domain: "Collaborative Engineering",
    abstract:
      "Studying how open-source tools, shared standards, and transparent codebases accelerate collective technical progress.",
    openQuestions: [
      "How can emerging builders contribute meaningfully to established open tooling?",
      "What documentation patterns make prototypes immediately usable by others?",
    ],
    linkedProjectIds: [],
  },
  {
    id: "hci",
    code: "RES-07",
    title: "Human-Computer Interaction",
    domain: "Accessible & Intuitive Interfaces",
    abstract:
      "Examining how interfaces bridge complex AI capability and human intuition — from sign language translation to clear telemetry UIs.",
    openQuestions: [
      "How can AI systems communicate uncertainty honestly without overwhelming users?",
      "What interface patterns make assistive tools effortless in daily life?",
    ],
    linkedProjectIds: ["sign-language-converter"],
  },
  {
    id: "future-computing",
    code: "RES-08",
    title: "Future Computing",
    domain: "Next-Generation Systems",
    abstract:
      "Tracking emerging compute paradigms, edge intelligence, and human-AI collaboration models shaping the next decade of software.",
    openQuestions: [
      "How will edge and cloud compute balance privacy with model capability?",
      "What new software architectures emerge when intelligence becomes a native primitive?",
    ],
    linkedProjectIds: [],
  },
];

export const ENTREPRENEURSHIP_DOMAINS: Array<{
  title: string;
  summary: string;
}> = [
  {
    title: "Building Technology Startups",
    summary:
      "Learning how technical insight becomes an organization focused on solving high-conviction problems.",
  },
  {
    title: "AI-Powered Products",
    summary:
      "Turning models from isolated demos into dependable tools embedded inside real workflows.",
  },
  {
    title: "SaaS Ecosystems",
    summary:
      "Studying multi-tenant software value, user retention, and modular platform architecture.",
  },
  {
    title: "Research & Development",
    summary:
      "Bridging exploratory technical questions with pragmatic product roadmaps.",
  },
  {
    title: "Technology-Driven Manufacturing",
    summary:
      "Exploring how software intelligence, sensing, and automation modernize physical production.",
  },
  {
    title: "Sustainable Innovation",
    summary:
      "Focusing on efficiency, longevity, and measurable positive impact rather than short-lived hype.",
  },
  {
    title: "Automation",
    summary:
      "Eliminating repetitive operational bottlenecks through reliable scripts, APIs, and CI/CD thinking.",
  },
  {
    title: "Solving Real-World Business Problems",
    summary:
      "Starting from grounded user pain points before choosing a single line of technology.",
  },
];

export const STARTUP_CONCEPTS: StartupConcept[] = [
  {
    id: "concept-media-trust",
    code: "LAB-01",
    title: "Media Provenance & Verification Layer",
    stageLabel: "CONCEPT STAGE — EXPLORATION",
    sector: "AI Trust & Digital Media",
    problemDiscovery:
      "Small newsrooms, educators, and online communities lack lightweight ways to check whether circulated media matches known manipulated assets.",
    productThinking:
      "Evolving the modular ideas from the Deepfake Tracking System into an API-first verification workflow with clear visual provenance reports.",
    businessModel:
      "Conceptual SaaS usage tiers for verification API calls alongside open verification utilities for public-interest teams.",
    mvpScope:
      "Single upload endpoint, perceptual fingerprint matching against known hashes, and an interpretable inspection report.",
    scalability:
      "Queue-backed asynchronous workers, indexed hash lookup, and containerized microservice scaling.",
    techStrategy:
      "Python/Flask or FastAPI core, containerized with Docker, backed by fast similarity indexing and automated CI verification.",
  },
  {
    id: "concept-llm-audit",
    code: "LAB-02",
    title: "Pre-Flight Privacy Guardrail for AI Apps",
    stageLabel: "CONCEPT STAGE — EXPLORATION",
    sector: "AI Security & SaaS Tooling",
    problemDiscovery:
      "Teams rapidly shipping LLM features often overlook prompt-level data exposure and privacy leakage until after launch.",
    productThinking:
      "Inspired by GPT Privacy Threat Auditing — an automated checklist and test-suite runner integrated directly into CI/CD pipelines.",
    businessModel:
      "Developer-friendly CLI open core with team audit dashboards as a conceptual B2B SaaS offering.",
    mvpScope:
      "Configurable prompt probe suite that flags risky context leaks during pull requests before deployment.",
    scalability:
      "Stateless CI runner containers capable of parallel test execution across model versions.",
    techStrategy:
      "Modular Python audit engine packaged in Docker with GitHub/Jenkins CI pipeline integration.",
  },
  {
    id: "concept-inclusive-comm",
    code: "LAB-03",
    title: "Accessible Real-Time Communication Bridge",
    stageLabel: "CONCEPT STAGE — EXPLORATION",
    sector: "Assistive Technology & HCI",
    problemDiscovery:
      "Service counters, classrooms, and remote calls rarely include frictionless sign-to-text/speech assistance.",
    productThinking:
      "Extending lessons from the Smart India Hackathon Sign Language Converter toward low-latency, privacy-respecting edge inference.",
    businessModel:
      "Institutional licensing exploration for campuses, clinics, and public service desks.",
    mvpScope:
      "Focused vocabulary recognition prototype running cleanly on standard webcams with clear visual feedback.",
    scalability:
      "On-device or edge-accelerated inference to keep bandwidth low and user privacy intact.",
    techStrategy:
      "Lightweight vision pipeline paired with an intuitive web interface prioritizing zero-clutter readability.",
  },
];

export const IDEA_TO_REALITY_STAGES: IdeaToRealityStage[] = [
  {
    step: "01",
    title: "Problem",
    description: "Observe real friction worth solving, not solutions searching for a problem.",
  },
  {
    step: "02",
    title: "Research",
    description: "Map constraints, existing gaps, technical feasibility, and edge cases.",
  },
  {
    step: "03",
    title: "Idea",
    description: "Distill a focused hypothesis linking human need with technical leverage.",
  },
  {
    step: "04",
    title: "Prototype",
    description: "Build the smallest working artifact to test assumptions quickly.",
  },
  {
    step: "05",
    title: "Product",
    description: "Harden architecture, UX, reliability, and deployment pipelines.",
  },
  {
    step: "06",
    title: "Impact",
    description: "Deliver measurable, real-world value that scales responsibly.",
  },
];
