export interface DiagramNode {
  id: string
  name: string
  role: string
  detail: string
  boundary: string
}

export interface ProjectDiagramSpec {
  coreLabel: string
  coreTitle: string
  coreSub: string
  coreMeta: string
  toolbarLabel: string
  nodes: DiagramNode[] // 6 nodes (left 3 + right 3) or 4 nodes (left 2 + right 2)
}

export interface ProjectItem {
  id: string
  code: string
  title: string
  subtitle: string
  featured?: boolean
  statusLabel: string
  problem: string
  built: string[]
  tech: string[]
  links: {
    repo: { url: string | null; label: string }
    demo: { url: string | null; label: string }
  }
  diagram: ProjectDiagramSpec
}

export interface SkillGroup {
  id: string
  area: string
  code: string
  items: string[]
}

export interface HackathonItem {
  event: string
  outcome: string
}

export interface HackathonPhoto {
  id: string
  src: string
  alt: string
  event: string
  caption: string
}

export interface CertificateItem {
  id: string
  category: 'Tech Simulation' | 'Hackathon'
  title: string
  issuer: string
  date: string
  highlights: string
  imageSrc: string
  verificationCode?: string
}

export const PROFILE = {
  name: 'Shivam Swastik Ray',
  callsign: 'SHIVAM SWASTIK RAY',
  roleLine: 'B.Tech AI & Data Science · Class of 2029',
  location: 'Pune, Maharashtra',
  portraitSrc: './images/profile.jpg',
  education: {
    institution: 'Ajeenkya D Y Patil University, Pune',
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    minor: 'Minor Degree- Cybersecurity',
    graduation: 'Expected August 2029',
    classOf: 'Class of 2029',
  },
  pitch:
    'B.Tech Artificial Intelligence & Data Science student (class of 2029) who builds LLM agents, computer vision and security applications in Python, Java, C++ and JavaScript.',
  seeking: 'Seeking SWE & AI/ML Internships',
  resumePath: './Shivam_Swastik_Ray_Resume.pdf',
  contact: {
    email: 'shivamswastikr@gmail.com',
    githubUrl: 'https://github.com/Shivam-ray-06',
    githubHandle: 'github.com/Shivam-ray-06',
    linkedinUrl: 'https://www.linkedin.com/in/shivam-swastik-ray-2b23a1409',
    linkedinHandle: 'linkedin.com/in/shivam-swastik-ray-2b23a1409',
  },
} as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jarvis-3',
    code: 'SYS-01 // MULTI-AGENT AI',
    title: 'Jarvis 3.0: Multi-Agent AI Assistant',
    subtitle: 'Modular orchestrator + 6 specialist agents + 18-tool calling loop',
    featured: true,
    statusLabel: 'Python · Docker · Gemini · Ollama',
    problem:
      'Coordinating specialized web, code, document, system, vision, and voice workflows across configurable LLM providers while isolating Python code execution.',
    built: [
      'Designed a modular assistant with an orchestrator and 6 specialist agents for web, code, document, system, vision and voice tasks.',
      'Registered 18 tools in an LLM tool-calling loop, including web search, file operations, PDF extraction and macOS desktop control.',
      'Unified Gemini, OpenAI-compatible APIs and local Ollama models behind a single LLM client, making the provider configurable.',
      'Sandboxed Python execution in Docker with networking disabled, CPU and memory limits, and a read-only mount.',
      'Added wake-word voice input (Whisper, voice activity detection), scheduled briefings and a Tkinter desktop overlay.',
    ],
    tech: [
      'Python',
      'Docker',
      'Gemini',
      'Ollama',
      'OpenAI-compatible APIs',
      'Whisper',
      'Voice Activity Detection',
      'Tkinter',
    ],
    links: {
      repo: {
        url: 'https://github.com/Shivam-ray-06/Jarvis-3.0',
        label: 'View GitHub Repo',
      },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'ORCHESTRATOR',
      coreTitle: 'Jarvis 3.0 Core',
      coreSub: '18-Tool Calling Loop',
      coreMeta: 'Gemini · OpenAI · Ollama',
      toolbarLabel: 'ARCHITECTURE // ORCHESTRATOR + 6 SPECIALIST AGENTS',
      nodes: [
        {
          id: 'web',
          name: 'Web Agent',
          role: 'Search & live retrieval',
          detail: 'Executes web search tools inside the 18-tool LLM calling loop.',
          boundary: 'Routed via Orchestrator -> configurable LLM client',
        },
        {
          id: 'document',
          name: 'Document Agent',
          role: 'File & PDF processing',
          detail: 'Performs file operations and PDF extraction registered in the tool-calling loop.',
          boundary: 'Scoped file operations via registered tool schemas',
        },
        {
          id: 'vision',
          name: 'Vision Agent',
          role: 'Visual context & overlay',
          detail: 'Handles vision tasks paired with the Tkinter desktop overlay.',
          boundary: 'Local Tkinter overlay driven by assistant state',
        },
        {
          id: 'code',
          name: 'Code Agent',
          role: 'Isolated Python execution',
          detail: 'Runs Python code inside a hardened Docker container.',
          boundary: 'Docker sandbox: no network, CPU & memory limits, read-only mount',
        },
        {
          id: 'system',
          name: 'System Agent',
          role: 'Host control & briefings',
          detail: 'Drives macOS desktop control and scheduled briefings.',
          boundary: 'Triggered by Orchestrator routing or scheduled tasks',
        },
        {
          id: 'voice',
          name: 'Voice Agent',
          role: 'Wake-word & speech input',
          detail: 'Captures wake-word voice input using Whisper and voice activity detection.',
          boundary: 'Audio gated by voice activity detection before transcription',
        },
      ],
    },
  },
  {
    id: 'adtcn',
    code: 'SEC-02 // THREAT CONTAINMENT',
    title: 'ADTCN: Autonomous Deception and Threat Containment Network',
    subtitle: 'Real-time multi-vector detection, weighted scoring, honeytokens & SOC telemetry',
    statusLabel: 'Java · C++ · JavaScript',
    problem:
      'Detecting and correlating multiple concurrent attack types in real time while automating containment and keeping forensic evidence logs tamper-evident.',
    built: [
      'Engineered a real-time platform that detects and correlates five attack types: phishing, DDoS, brute-force, SQL injection and ransomware.',
      'Designed an explainable weighted threat-scoring engine with endpoint isolation, decoy deployment and simulated encryption responses.',
      'Added honeytoken-based deception and SHA-256 hash chaining for tamper-evident evidence logs.',
      'Visualized attack paths on a live SOC dashboard using WebSocket telemetry and IP geolocation.',
    ],
    tech: ['Java', 'C++', 'JavaScript', 'WebSocket', 'SHA-256', 'IP Geolocation'],
    links: {
      repo: {
        url: 'https://github.com/Shivam-ray-06/adtcn-threat-containment-network',
        label: 'View GitHub Repo',
      },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'SCORING ENGINE',
      coreTitle: 'Weighted Threat Core',
      coreSub: '5-Vector Correlation',
      coreMeta: 'Explainable Risk Scoring',
      toolbarLabel: 'ARCHITECTURE // REAL-TIME DETECTION & CONTAINMENT',
      nodes: [
        {
          id: 'vectors-net',
          name: 'Phishing & DDoS',
          role: 'Network & lure telemetry',
          detail: 'Detects and correlates phishing and DDoS traffic patterns in real time.',
          boundary: 'Ingested into explainable weighted threat-scoring engine',
        },
        {
          id: 'vectors-host',
          name: 'Brute-Force & SQLi',
          role: 'Auth & query probing',
          detail: 'Detects credential brute-forcing and SQL injection attempts alongside ransomware.',
          boundary: 'Correlated across endpoints before containment triggers',
        },
        {
          id: 'honeytoken',
          name: 'Honeytoken Trap',
          role: 'Deception & decoy assets',
          detail: 'Deploys decoys and honeytoken traps to surface attacker lateral movement.',
          boundary: 'Triggers automated decoy deployment on threshold breach',
        },
        {
          id: 'containment',
          name: 'Endpoint Isolation',
          role: 'Autonomous containment',
          detail: 'Executes endpoint isolation and simulated encryption containment responses.',
          boundary: 'Explainable score-driven containment action',
        },
        {
          id: 'forensics',
          name: 'SHA-256 Ledger',
          role: 'Tamper-evident logs',
          detail: 'Chains evidence events with SHA-256 hashes to preserve forensic integrity.',
          boundary: 'Append-only cryptographic hash chaining',
        },
        {
          id: 'soc',
          name: 'Live SOC View',
          role: 'WebSocket + IP Geo',
          detail: 'Visualizes live attack paths on a SOC dashboard via WebSocket telemetry.',
          boundary: 'Real-time WebSocket stream with IP geolocation mapping',
        },
      ],
    },
  },
  {
    id: 'aegis-ai',
    code: 'CV-03 // EMERGENCY RESPONSE',
    title: 'AegisAI: Emergency Response and Surveillance Platform',
    subtitle: 'End-to-end accident scene severity assessment & responder reporting',
    statusLabel: 'CV · Deep Learning · NLP',
    problem:
      'Evaluating accident scenes rapidly from surveillance inputs to deliver injury-severity estimates, medical-risk context, and hospital routing for responders.',
    built: [
      'Developed an end-to-end pipeline that analyzes accident scenes to assess incident severity.',
      'Generated injury-severity estimates, medical-risk predictions and emergency reports for responders.',
      'Integrated surveillance, emergency guidance, NLP, cloud services and hospital recommendation modules.',
    ],
    tech: ['Computer Vision', 'Deep Learning', 'NLP', 'Cloud Services'],
    links: {
      repo: {
        url: 'https://github.com/Shivam-ray-06/AEGISAI',
        label: 'View GitHub Repo',
      },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'PIPELINE CORE',
      coreTitle: 'AegisAI Engine',
      coreSub: 'CV + Deep Learning + NLP',
      coreMeta: 'Scene Severity Pipeline',
      toolbarLabel: 'ARCHITECTURE // ACCIDENT INTELLIGENCE & DISPATCH',
      nodes: [
        {
          id: 'surveillance',
          name: 'Surveillance Feed',
          role: 'Accident scene intake',
          detail: 'Captures and analyzes accident scene frames via computer vision models.',
          boundary: 'End-to-end scene ingestion to severity classifier',
        },
        {
          id: 'injury',
          name: 'Injury & Risk ML',
          role: 'Severity estimation',
          detail: 'Generates injury-severity estimates and medical-risk predictions.',
          boundary: 'Deep learning risk scoring from detected scene context',
        },
        {
          id: 'nlp-report',
          name: 'NLP Reporting',
          role: 'Responder summaries',
          detail: 'Produces structured emergency reports and guidance for first responders.',
          boundary: 'NLP generation + emergency guidance module',
        },
        {
          id: 'hospital',
          name: 'Hospital Routing',
          role: 'Cloud & dispatch module',
          detail: 'Connects cloud services with hospital recommendation modules.',
          boundary: 'Cloud-backed responder routing and guidance',
        },
      ],
    },
  },
  {
    id: 'math-ai-engine',
    code: 'SYM-04 // NEURO-SYMBOLIC',
    title: 'Math AI Engine',
    subtitle: 'Neuro-symbolic step-by-step engineering & science solver',
    statusLabel: 'LLMs · Symbolic Reasoning',
    problem:
      'Generating structured, step-by-step engineering and science solutions by pairing large language models with deterministic symbolic reasoning.',
    built: [
      'Combined symbolic reasoning with large language models to generate step-by-step engineering and science solutions.',
    ],
    tech: ['LLMs', 'Symbolic Reasoning'],
    links: {
      repo: { url: null, label: 'GitHub Repo: TODO' },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'REASONING BRIDGE',
      coreTitle: 'Neuro-Symbolic Core',
      coreSub: 'LLM + Symbolic Engine',
      coreMeta: 'Step-by-Step Verification',
      toolbarLabel: 'ARCHITECTURE // NEURO-SYMBOLIC SOLVER FLOW',
      nodes: [
        {
          id: 'problem-in',
          name: 'Problem Parser',
          role: 'Engineering & science',
          detail: 'Parses natural-language engineering and science prompts into structured math.',
          boundary: 'LLM-assisted formulation of equations & constraints',
        },
        {
          id: 'llm-plan',
          name: 'LLM Strategist',
          role: 'Solution planning',
          detail: 'Proposes solution strategies and intermediate reasoning steps.',
          boundary: 'Large language model reasoning layer',
        },
        {
          id: 'symbolic',
          name: 'Symbolic Solver',
          role: 'Exact derivation',
          detail: 'Executes symbolic manipulation to verify intermediate mathematical steps.',
          boundary: 'Deterministic symbolic reasoning engine',
        },
        {
          id: 'steps-out',
          name: 'Step-by-Step Output',
          role: 'Explained derivations',
          detail: 'Renders complete, step-by-step engineering and science solutions.',
          boundary: 'Verified derivation + clear explanatory steps',
        },
      ],
    },
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    area: 'Languages',
    code: '01',
    items: ['Python', 'C++', 'Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'aiml',
    area: 'AI / ML',
    code: '02',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'OpenCV',
      'Hugging Face Transformers',
      'YOLO',
      'MediaPipe',
      'NumPy',
      'Pandas',
    ],
  },
  {
    id: 'llm-systems',
    area: 'LLM Systems',
    code: '03',
    items: [
      'AI agents',
      'Tool calling',
      'Retrieval-augmented generation',
      'Vector databases (ChromaDB)',
      'Ollama',
    ],
  },
  {
    id: 'backend-web',
    area: 'Backend & Web',
    code: '04',
    items: ['FastAPI', 'Flask', 'React.js', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Firebase'],
  },
  {
    id: 'cloud-tools',
    area: 'Cloud & Tools',
    code: '05',
    items: ['AWS', 'Google Cloud Platform', 'Docker', 'Git', 'GitHub Actions', 'Linux'],
  },
]

export const EXPERIENCE = [
  {
    role: 'Artificial Intelligence Virtual Intern',
    organization: 'Unlox Academy',
    period: 'Dec 2025 – Feb 2026',
    details: [
      'Implemented computer vision and NLP applications through machine learning and deep learning projects.',
    ],
  },
]

export const HACKATHONS: HackathonItem[] = [
  {
    event: 'Smart India Hackathon 2026',
    outcome: 'Qualified for Round 2',
  },
  {
    event: 'Paytm AI Hackathon',
    outcome: 'Participant',
  },
  {
    event: 'Smart India Hackathon 2025',
    outcome: 'Participant',
  },
]

export const HACKATHON_PHOTOS: HackathonPhoto[] = [
  {
    id: 'sih-solo',
    src: './images/hackathon-sih-solo.jpg',
    alt: 'Shivam Swastik Ray standing next to the Smart India Hackathon 2026 banner at ADYPU Pune',
    event: 'Smart India Hackathon 2026 · ADYPU Pune',
    caption: 'Internal Hackathon for SIH 2026 at School of Engineering, Ajeenkya D Y Patil University, Pune.',
  },
  {
    id: 'sih-team',
    src: './images/hackathon-sih-team.jpg',
    alt: 'Shivam Swastik Ray and teammates beside the SIH presentation screen and ADYPU banner',
    event: 'Smart India Hackathon · Team Showcase',
    caption: 'Team presentation during the campus Smart India Hackathon round at ADYPU Pune.',
  },
  {
    id: 'sih-duo',
    src: './images/hackathon-sih-duo.jpg',
    alt: 'Shivam Swastik Ray with a teammate beside the SIH 2026 banner',
    event: 'Smart India Hackathon 2026',
    caption: 'On-site build & evaluation session for Smart India Hackathon 2026 (Qualified for Round 2).',
  },
  {
    id: 'paytm-desk',
    src: './images/hackathon-paytm-desk.jpg',
    alt: 'Shivam Swastik Ray and teammates coding at the Paytm AI Hackathon workspace',
    event: 'Paytm AI Hackathon · Build Sprint',
    caption: 'Live coding and debugging session with teammates at the Paytm AI Hackathon.',
  },
  {
    id: 'paytm-group',
    src: './images/hackathon-paytm-group.jpg',
    alt: 'Group photo of participants at the Paytm AI Hackathon venue',
    event: 'Paytm AI Hackathon · Cohort',
    caption: 'Participants gathered at the Paytm AI Hackathon venue.',
  },
]

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'deloitte-tech',
    category: 'Tech Simulation',
    title: 'Deloitte Technology Job Simulation',
    issuer: 'Deloitte · Issued via Forage',
    date: 'October 17, 2025',
    highlights: 'Practical tasks completed: Coding, Development',
    imageSrc: './certificates/deloitte-tech.png',
    verificationCode: 'txBCuLkGuCwg925Qo',
  },
  {
    id: 'aws-sa',
    category: 'Tech Simulation',
    title: 'AWS Solutions Architecture Job Simulation',
    issuer: 'Amazon Web Services · Issued via Forage',
    date: 'October 17, 2025',
    highlights: 'Practical tasks completed: Designing a simple, scalable, hosting architecture',
    imageSrc: './certificates/aws-solutions-architecture.png',
    verificationCode: 'aiu3DzkxSuqhRgpG7',
  },
  {
    id: 'deloitte-data',
    category: 'Tech Simulation',
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Deloitte · Issued via Forage',
    date: 'October 17, 2025',
    highlights: 'Practical tasks completed: Data analysis, Forensic technology',
    imageSrc: './certificates/deloitte-data-analytics.png',
    verificationCode: 'zz5PAamcWD5k5f7yQ',
  },
  {
    id: 'paytm-cert',
    category: 'Hackathon',
    title: 'Paytm AI Hackathon — Certificate of Participation',
    issuer: 'Paytm AI Community',
    date: 'Paytm AI Hackathon',
    highlights: 'Recognized for participating and building AI-driven solutions at Paytm AI Hackathon.',
    imageSrc: './certificates/paytm-ai-hackathon.png',
  },
  {
    id: 'sih-cert',
    category: 'Hackathon',
    title: 'Internal Hackathon 2026 (SIH 2026) — Certificate of Participation',
    issuer: 'School of Engineering, ADYPU · MoE Innovation Cell',
    date: 'September 2–3, 2026',
    highlights: 'Active participation in Internal Hackathon 2026 at Ajeenkya D Y Patil University, Pune.',
    imageSrc: './certificates/sih-2026.png',
  },
]
