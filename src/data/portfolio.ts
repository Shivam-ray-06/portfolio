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
  tier: 'top' | 'more'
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
    tier: 'top',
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
    tier: 'top',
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
    tier: 'top',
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
    tier: 'top',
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
  {
    id: 'scamshield-upi',
    code: 'SEC-05 // FINTECH DEFENSE',
    title: 'Paytm ScamShield: UPI Fraud Protection PWA',
    subtitle: 'Pure-Rust GBDT + exact Shapley attribution, multilingual voice alerts & 1930 workflow',
    tier: 'more',
    statusLabel: 'Rust · axum · React 19 · SQLite',
    problem:
      'Intercepting real-time UPI social-engineering scams before funds leave the account using behavioral context, explainable ML risk attribution, and cooling-off guardrails.',
    built: [
      'Engineered a 100% pure-Rust backend (axum, tokio, rusqlite) powering a mobile-first React 19 + TypeScript PWA.',
      'Trained a 120-tree pure-Rust GBDT model (0.9807 ROC AUC on 4,000 held-out test transactions) paired with exact 256-coalition Shapley attribution.',
      'Built an LLM scam-text reader (Groq -> OpenRouter -> Anthropic fallback chain) and cached gTTS audio warnings in English, Hindi, and Marathi.',
      'Implemented a 30-second cool-off timer on high-risk transfers, mule-graph flagging, DPDP consent controls, and 1930 cybercrime complaint drafting.',
    ],
    tech: ['Rust', 'axum', 'SQLite (rusqlite)', 'React 19', 'TypeScript', 'GBDT + Shapley', 'LLM / gTTS'],
    links: {
      repo: {
        url: 'https://github.com/Shivam-ray-06/scamshield-upi',
        label: 'View GitHub Repo',
      },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'RUST ENGINE',
      coreTitle: 'ScamShield Server',
      coreSub: 'axum + GBDT + Shapley',
      coreMeta: '0.9807 Held-Out ROC AUC',
      toolbarLabel: 'ARCHITECTURE // PURE-RUST UPI FRAUD INTERCEPTION',
      nodes: [
        {
          id: 'context-ui',
          name: 'Context PWA',
          role: 'React 19 + DPDP gate',
          detail: 'Captures call state, typing speed, time of day, and consent-gated message context.',
          boundary: 'Mobile-first React 19 + TypeScript frontend',
        },
        {
          id: 'rust-ml',
          name: 'GBDT + Shapley',
          role: '120-tree Rust model',
          detail: 'Computes fraud risk and exact 256-coalition Shapley feature attribution in pure Rust.',
          boundary: 'Zero Python runtime dependency in production inference',
        },
        {
          id: 'mule-db',
          name: 'Mule Graph & DB',
          role: 'SQLite WAL store',
          detail: 'Persists checks, mule flags, feedback reports, and consent records in embedded SQLite.',
          boundary: 'rusqlite bundled storage layer',
        },
        {
          id: 'llm-tts',
          name: 'LLM + Voice Alert',
          role: 'EN / HI / MR gTTS',
          detail: 'Analyzes scam texts across LLM providers and plays localized MP3 voice warnings.',
          boundary: 'Disk-cached LLM & gTTS audio with fallback templates',
        },
        {
          id: 'cooloff',
          name: '30s Cool-Off Gate',
          role: 'Hard-stop guardrail',
          detail: 'Enforces a 30-second cool-off timer and emergency Call Family prompt before payment.',
          boundary: 'Triggered automatically on hard_stop risk verdict',
        },
        {
          id: 'complaint',
          name: '1930 Complaint',
          role: 'Cybercrime draft',
          detail: 'Pre-fills copyable cybercrime.gov.in / 1930 fraud complaint drafts and history.',
          boundary: 'Backed by /api/v1/complaints persistence',
        },
      ],
    },
  },
  {
    id: 'chronograph',
    code: 'SEC-06 // TEMPORAL GRAPH IDS',
    title: 'ChronoGraph: Temporal Graph Intrusion Detection',
    subtitle: 'C++17 sliding-window graph engine, Java 17 sandbox API, Python ML & TypeScript UI',
    tier: 'more',
    statusLabel: 'C++17 · Java 17 · Python · TypeScript',
    problem:
      'Exploring whether tracking how network relationships evolve across time-ordered sliding-window graph snapshots reveals suspicious behavior missed by static flow models.',
    built: [
      'Built a C++17 streaming temporal graph and sliding-window feature extractor (chrono_features) with RFC 4180 CSV ingestion and 24+ unit tests.',
      'Created a dependency-free Java 17 HTTP REST API orchestrating the C++ binary via strict ProcessBuilder isolation and path-traversal sandboxing.',
      'Implemented a Python CICIDS2017 offline pipeline (67 unit tests) with chronological leakage-safe splits, Robust MAD, and Isolation Forest PR-AUC baselines.',
      'Delivered a dependency-free TypeScript analyst console with SVG temporal activity timelines, circular topology view, and multi-stage Docker Compose.',
    ],
    tech: ['C++17', 'Java 17', 'Python', 'TypeScript', 'Isolation Forest', 'Docker Compose'],
    links: {
      repo: {
        url: 'https://github.com/Shivam-ray-06/chronograph',
        label: 'View GitHub Repo',
      },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'ORCHESTRATION',
      coreTitle: 'Java 17 REST API',
      coreSub: 'ProcessBuilder Sandbox',
      coreMeta: 'Multi-Language Pipeline',
      toolbarLabel: 'ARCHITECTURE // TEMPORAL GRAPH IDS PIPELINE',
      nodes: [
        {
          id: 'csv-prep',
          name: 'CICIDS2017 Prep',
          role: 'Python stdlib CLI',
          detail: 'Converts raw flow CSVs into canonical ChronoGraph events with 67 unit tests.',
          boundary: 'Chronological splits with leakage-resistant boundary purge',
        },
        {
          id: 'cpp-graph',
          name: 'C++17 Graph Core',
          role: 'Sliding-window engine',
          detail: 'Computes flow direction, duration deltas, new-peer ratio, and fan-out growth.',
          boundary: 'Native C++17 binary with 24+ unit tests',
        },
        {
          id: 'ml-eval',
          name: 'Anomaly Baselines',
          role: 'MAD + Isolation Forest',
          detail: 'Evaluates temporal graph features using Robust MAD, Isolation Forest, and PR-AUC.',
          boundary: 'Leakage-safe train/val/test evaluation harness',
        },
        {
          id: 'ts-console',
          name: 'TypeScript UI',
          role: 'SVG topology & charts',
          detail: 'Displays 33-column feature views, SVG temporal timelines, and circular topology.',
          boundary: 'Dependency-free frontend served via Docker Compose',
        },
        {
          id: 'sandbox',
          name: 'Atomic Job Store',
          role: 'Path-safe outputs',
          detail: 'Enforces path-traversal sandboxing and atomic job output files from Java 17.',
          boundary: 'Isolated execution with pinned unprivileged containers',
        },
        {
          id: 'docker-stack',
          name: 'Docker Compose',
          role: 'Pinned multi-stage',
          detail: 'Packages Java 17, Python 3.12, and Node 22 containers bound to loopback ports.',
          boundary: 'Health-checked local reproducible deployment',
        },
      ],
    },
  },
  {
    id: 'georeasonbench',
    code: 'AI-07 // VLM BENCHMARK',
    title: 'GeoReasonBench: Geometry Reasoning Benchmark for MLLMs',
    subtitle: 'Synthetic geometry diagrams, symbolic ground truth, failure taxonomy & C++ kernels',
    tier: 'more',
    statusLabel: 'Python · C++ · PyBind11 · MLLMs',
    problem:
      'Evaluating spatial and geometric reasoning in multimodal LLMs and VLMs using verifiable symbolic ground truth instead of noisy hand-curated datasets.',
    built: [
      'Built an end-to-end synthetic geometry generator combining geometric primitives, a diagram renderer, and a symbolic solver for reasoning traces.',
      'Implemented modular LLM/VLM evaluation adapters, batch runners, and automated failure-mode taxonomy reports.',
      'Added an optional PyBind11 C++ geometry kernel for distance/angle/polygon computations and a Geometry-Aware Attention adapter prototype.',
    ],
    tech: ['Python', 'C++', 'PyBind11', 'NumPy', 'Multimodal LLMs', 'Gradio'],
    links: {
      repo: {
        url: 'https://github.com/Shivam-ray-06/GeoReasonBench-v2',
        label: 'View GitHub Repo',
      },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'BENCHMARK CORE',
      coreTitle: 'GeoReasonBench',
      coreSub: 'Synthetic + Symbolic',
      coreMeta: 'MLLM Spatial Evaluation',
      toolbarLabel: 'ARCHITECTURE // GEOMETRY BENCHMARK PIPELINE',
      nodes: [
        {
          id: 'geo-gen',
          name: 'Diagram Generator',
          role: 'Primitives & renderer',
          detail: 'Synthesizes geometric primitives and renders clean benchmark diagrams.',
          boundary: 'Deterministic problem records with metadata',
        },
        {
          id: 'geo-sym',
          name: 'Symbolic Solver',
          role: 'Ground-truth traces',
          detail: 'Produces exact symbolic answers and structured multi-step reasoning traces.',
          boundary: 'Verifiable reference oracle per problem',
        },
        {
          id: 'geo-cpp',
          name: 'C++ PyBind11 Core',
          role: 'Accelerated geometry',
          detail: 'Accelerates heavy distance, angle, and polygon area checks via C++ kernels.',
          boundary: 'Optional native PyBind11 extension module',
        },
        {
          id: 'geo-eval',
          name: 'VLM Evaluator',
          role: 'Taxonomy & attention',
          detail: 'Benchmarks MLLMs, classifies failure modes, and tests Geometry-Aware Attention.',
          boundary: 'Automated Markdown benchmark reports',
        },
      ],
    },
  },
  {
    id: 'rag-engine',
    code: 'AI-08 // VECTOR DATABASE',
    title: 'Custom RAG Engine with C++ Vector Database',
    subtitle: 'C++14 Exact KNN & LSH vector store bridged via pybind11 to local LLM synthesis',
    tier: 'more',
    statusLabel: 'C++14 · pybind11 · PyTorch · Transformers',
    problem:
      'Understanding and accelerating vector similarity search from first principles by building a C++ vector database rather than relying on black-box libraries.',
    built: [
      'Implemented a memory-efficient C++14 Vector Database supporting Exact K-Nearest Neighbors (KNN) and Locality-Sensitive Hashing (LSH) with cosine similarity.',
      'Exposed the C++ vector engine directly to Python via a native pybind11 + CMake extension to avoid GIL bottlenecks during vector search.',
      'Wired an end-to-end RAG pipeline covering PDF/TXT ingestion, chunking, all-MiniLM-L6-v2 embeddings, LSH indexing, and TinyLlama synthesis.',
    ],
    tech: ['C++14', 'pybind11', 'CMake', 'Python', 'PyTorch', 'Hugging Face Transformers'],
    links: {
      repo: {
        url: 'https://github.com/Shivam-ray-06/rag-engine-custom-vector-db',
        label: 'View GitHub Repo',
      },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'NATIVE BRIDGE',
      coreTitle: 'pybind11 Core',
      coreSub: 'Zero-GIL Vector Bridge',
      coreMeta: 'C++14 <-> Python ML',
      toolbarLabel: 'ARCHITECTURE // CUSTOM C++ VECTOR DB + RAG',
      nodes: [
        {
          id: 'doc-ingest',
          name: 'PDF / TXT Ingest',
          role: 'Chunking & PyPDF2',
          detail: 'Loads PDF and text documents and splits them into retrieval chunks.',
          boundary: 'Modular Python ingestion pipeline',
        },
        {
          id: 'minilm',
          name: 'Dense Embeddings',
          role: 'all-MiniLM-L6-v2',
          detail: 'Encodes chunks and user queries into dense vectors via SentenceTransformers.',
          boundary: 'PyTorch + Hugging Face Transformers',
        },
        {
          id: 'cpp-vdb',
          name: 'C++14 Vector DB',
          role: 'Exact KNN & LSH',
          detail: 'Indexes and searches embeddings using Cosine Similarity KNN and LSH buckets.',
          boundary: 'Zero-dependency C++14 compiled via CMake',
        },
        {
          id: 'tinyllama',
          name: 'Local LLM RAG',
          role: 'TinyLlama synthesis',
          detail: 'Injects retrieved context chunks into local TinyLlama prompts for grounded answers.',
          boundary: 'Fully local retrieval-augmented generation',
        },
      ],
    },
  },
  {
    id: 'student-portal',
    code: 'WEB-09 // FULL-STACK C++',
    title: 'University Student Management Portal',
    subtitle: 'C++17 Drogon REST API, React 18 TypeScript dashboard & PostgreSQL trigger engine',
    tier: 'more',
    statusLabel: 'C++17 · Drogon · React 18 · PostgreSQL',
    problem:
      'Delivering fast academic record management, automated trigger-based grading, and analytics reports on a C++17 web backend paired with a typed React UI.',
    built: [
      'Built a C++17 Drogon non-blocking REST API backend with JsonCpp controllers, CORS middleware, and Docker Compose orchestration.',
      'Designed a PostgreSQL 15 relational schema with PL/pgSQL triggers for automatic score-to-grade computation (A+ through F).',
      'Created a React 18 + TypeScript + Tailwind CSS dashboard for student CRUD, course directories, Recharts visualizations, and CSV/print reports alongside a C++17 OOP console app.',
    ],
    tech: ['C++17', 'Drogon', 'React 18', 'TypeScript', 'PostgreSQL 15', 'Tailwind CSS', 'Docker'],
    links: {
      repo: {
        url: 'https://github.com/Shivam-ray-06/student-management-portal',
        label: 'View GitHub Repo',
      },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'C++17 BACKEND',
      coreTitle: 'Drogon REST API',
      coreSub: 'Trantor Event Loop',
      coreMeta: 'JsonCpp + CORS Filter',
      toolbarLabel: 'ARCHITECTURE // FULL-STACK C++17 ACADEMIC PORTAL',
      nodes: [
        {
          id: 'react-admin',
          name: 'React 18 Admin UI',
          role: 'TypeScript + Recharts',
          detail: 'Provides student CRUD, course directory, analytics charts, and honor-roll exports.',
          boundary: 'Axios service layer communicating with Drogon API',
        },
        {
          id: 'pg-triggers',
          name: 'PostgreSQL 15',
          role: 'PL/pgSQL auto-grading',
          detail: 'Computes A+ through F grades automatically from internal/external scores via triggers.',
          boundary: 'Relational FK schema inside Dockerized Postgres',
        },
        {
          id: 'controllers',
          name: 'API Controllers',
          role: 'Student & Report routes',
          detail: 'Handles Student, Course, Academic, Dashboard, and Report REST endpoints.',
          boundary: 'C++17 Drogon controllers tested via Postman v2.1',
        },
        {
          id: 'cpp-console',
          name: 'C++17 Console App',
          role: 'OOP + STL CSV store',
          detail: 'Independent C++17 CLI practical using std::vector, std::map, and fstream persistence.',
          boundary: 'Standalone CMake C++17 OOP binary',
        },
      ],
    },
  },
  {
    id: 'enumgenie-2027',
    code: 'PWA-10 // CIVIC AI',
    title: 'EnumGenie 2027: Census & Digital Enumeration PWA',
    subtitle: 'Offline-first PWA, Gemini Multimodal Census Mitra, C++ edge validation & Java backend',
    tier: 'more',
    statusLabel: 'PWA · Gemini AI · C++ WASM · Java · Firebase',
    problem:
      'Supporting accurate, multilingual census data collection in low-connectivity rural areas while validating demographic bounds and hashing PII at the edge.',
    built: [
      'Built an offline-first Progressive Web App with Service Workers, dual Citizen & Admin dashboards, and a 16-language selector for the Hack2Skill Census 2027 challenge.',
      'Integrated Gemini Multimodal AI ("Census Mitra") for conversational text, voice, and image guidance during citizen self-enumeration.',
      'Combined a C++ edge-validation/SHA-256 hashing module (wasm-core) with Java ingestion sanitization utilities and Firebase architecture.',
    ],
    tech: ['JavaScript', 'PWA / Service Worker', 'Gemini AI', 'C++ / WebAssembly', 'Java', 'Firebase'],
    links: {
      repo: {
        url: 'https://github.com/Shivam-ray-06/enumgenie-2027',
        label: 'View GitHub Repo',
      },
      demo: { url: null, label: 'Live Demo: TODO' },
    },
    diagram: {
      coreLabel: 'EDGE & AI LAYER',
      coreTitle: 'EnumGenie Core',
      coreSub: 'Offline PWA + Gemini',
      coreMeta: '16 Regional Languages',
      toolbarLabel: 'ARCHITECTURE // OFFLINE ENUMERATION & EDGE VALIDATION',
      nodes: [
        {
          id: 'pwa-ui',
          name: 'Citizen & Admin PWA',
          role: 'Offline Service Worker',
          detail: 'Runs self-enumeration wizard and HTML5 Canvas admin analytics in low-connectivity areas.',
          boundary: 'Offline-capable browser storage & sync',
        },
        {
          id: 'census-mitra',
          name: 'Gemini Census Mitra',
          role: 'Multimodal AI guide',
          detail: 'Assists citizens across text, voice, and image prompts in 16 languages.',
          boundary: 'Gemini multimodal conversational flow',
        },
        {
          id: 'wasm-cpp',
          name: 'C++ Edge Validator',
          role: 'crypto-validator.cpp',
          detail: 'Validates demographic bounds locally and hashes PII via SHA-256 edge simulation.',
          boundary: 'wasm-core local privacy check before transit',
        },
        {
          id: 'java-fb',
          name: 'Java + Firebase',
          role: 'Sanitized ingestion',
          detail: 'Applies XSS/SQLi stripping and cross-field checks in CensusDataIngestion.java.',
          boundary: 'Firebase Hosting / Cloud Functions layer',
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
