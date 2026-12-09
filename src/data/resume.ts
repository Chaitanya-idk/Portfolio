export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  oneLiner: string;
  problem: string;
  contribution: string;
  features: string[];
  tools: string[];
  githubUrl?: string;
  liveUrl?: string;
  accent: string;
  accentSecondary: string;
  themeVariant: 'sage' | 'vschat' | 'codeez';
  architectureNodes: string[];
}

export interface SkillCategory {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
  skills: string[];
  activeTrack?: {
    label: string;
    url: string;
  };
}

export interface TimelineEntry {
  id: string;
  sector: 'experience' | 'achievement' | 'education';
  period: string;
  tag: string;
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  link?: {
    label: string;
    url: string;
  };
}

export const RESUME_DATA = {
  identity: {
    name: 'Neeli Hema Sai Chaitanya',
    shortCallsign: 'NHSC // 001',
    title: 'Software Developer · Full-Stack Engineer · Generative AI Builder',
    location: 'Vijayawada, India',
    coordinates: '16.5062° N · 80.6480° E',
    email: 'neeli.sai15106@gmail.com',
    phone: '+91 8919073694',
    phoneRaw: '8919073694',
    github: 'https://github.com/Chaitanya-idk',
    githubHandle: 'github.com/Chaitanya-idk',
    linkedin: 'https://linkedin.com/in/hema-sai-chaitanya-neeli',
    linkedinHandle: 'linkedin.com/in/hema-sai-chaitanya-neeli',
    resumePdfPath: '/Neeli_Hema_Sai_Chaitanya_Resume.pdf',
    resumeDownloadName: 'Neeli_Hema_Sai_Chaitanya_Resume.pdf',
  },
  hero: {
    heading: 'CHALLENGING THE LIMITS OF CODE.',
    intro:
      'Final-year Computer Science engineer (9.0 GPA) at VIT-Amaravati building production full-stack architectures, end-to-end encrypted real-time systems, and fine-tuned Vision-Language AI pipelines.',
  },
  about: {
    headline: 'Precision systems engineering meets frontier Generative AI.',
    paragraphs: [
      "I'm Neeli Hema Sai Chaitanya, a final-year B.Tech Computer Science student at Vellore Institute of Technology - Amaravati (9.0/10.0 GPA), operating out of Vijayawada. My foundation spans core systems—Data Structures, OOP with Java, DBMS, and Operating Systems—paired with hands-on full-stack execution in Python, React, and TypeScript.",
      "What pulls me forward is the intersection where deterministic software architecture meets adaptive AI. Whether I'm QLoRA/LoRA fine-tuning a Vision-Language Model like Qwen2.5-VL and grounding its output with ChromaDB RAG citations, or engineering a zero-knowledge end-to-end encrypted real-time communication stack with Fastify, Socket.IO, and PostgreSQL, I treat every build like a telemetry-critical system.",
      "I care deeply about software that feels unmistakably engineered: verifiable security, grounded AI responses instead of blind hallucinations, clean API boundaries, and interfaces that reward curiosity. Looking ahead, I want to contribute to ambitious engineering teams building resilient full-stack platforms and applied AI products at scale.",
    ],
    metrics: [
      { label: 'B.Tech CSE GPA', value: '9.0', suffix: '/10', detail: 'VIT-Amaravati (2023–Current)' },
      { label: '10th Grade Score', value: '100', suffix: '%', detail: 'VIBGYOR International School' },
      { label: 'Intermediate MPC', value: '92.2', suffix: '%', detail: 'FIITJEE Junior College' },
      { label: 'Verified Certs', value: '02', suffix: '', detail: 'AWS SAA & Oracle GenAI' },
    ],
    coursework: [
      'Data Structures & Algorithms',
      'OOP with Java',
      'Database Management Systems',
      'Operating Systems',
      'Machine Learning',
    ],
    softSkills: ['Team Collaboration', 'Ownership', 'Problem-solving', 'Adaptability'],
  },
  projects: [
    {
      id: 'sage',
      code: '01',
      name: 'SAGE',
      subtitle: 'AI Crop Disease Diagnosis & Advisory',
      oneLiner:
        'Multimodal Vision-Language diagnostic system identifying crop diseases across 5 crops from leaf imagery with RAG-cited treatment advisories.',
      problem:
        'Generic vision models often miss subtle agricultural pathology or fabricate treatment steps without agronomic grounding, leaving growers with unreliable guidance.',
      contribution:
        'Fine-tuned Qwen2.5-VL on Kaggle GPUs and engineered a Retrieval-Augmented Generation pipeline with ChromaDB so every diagnosis and remedy cites a verified crop knowledge base, served via FastAPI and React + TypeScript.',
      features: [
        'Leaf-photo disease classification and advisory across 5 crops',
        'Fine-tuned Qwen2.5-VL vision-language backbone on Kaggle GPU',
        'ChromaDB vector retrieval grounding responses with cited crop knowledge',
        'Full-stack FastAPI inference backend coupled with React & TypeScript UI',
      ],
      tools: ['Python', 'FastAPI', 'React', 'TypeScript', 'ChromaDB', 'Hugging Face', 'Kaggle GPU'],
      githubUrl: 'https://github.com/Chaitanya-idk/sage-app',
      accent: '#00E5FF',
      accentSecondary: '#10B981',
      themeVariant: 'sage',
      architectureNodes: ['Leaf Image Input', 'Qwen2.5-VL (Fine-tuned)', 'ChromaDB RAG Index', 'FastAPI Engine', 'Cited Advisory UI'],
    },
    {
      id: 'vschat',
      code: '02',
      name: 'VSChat',
      subtitle: 'Zero-Knowledge Private Chat, Calls & Watch Parties',
      oneLiner:
        'End-to-end encrypted communication platform featuring real-time messaging, voice/video calls, synchronized watch parties, and automated security verification.',
      problem:
        'Conventional real-time chat and media platforms retain server-side visibility into user messages, forcing users to trade privacy for rich collaboration features.',
      contribution:
        'Built using Claude AI agent workflows (agentic/vibe coding) with strict cryptographic boundaries—implementing end-to-end encryption so the server cannot read messages, backed by Fastify, Socket.IO, PostgreSQL, Prisma, and automated security tests.',
      features: [
        'End-to-end encrypted messaging where the server remains zero-knowledge',
        'Real-time voice & video calling alongside synchronized watch parties',
        'Low-latency Fastify + Socket.IO transport with PostgreSQL & Prisma persistence',
        'Automated security test suite validating cryptographic and access invariants',
      ],
      tools: ['Claude', 'React', 'TypeScript', 'Fastify', 'Socket.IO', 'PostgreSQL', 'Prisma'],
      githubUrl: 'https://github.com/Chaitanya-idk/VSchat',
      accent: '#7C3AED',
      accentSecondary: '#00E5FF',
      themeVariant: 'vschat',
      architectureNodes: ['Client E2EE Keypair', 'Socket.IO Realtime', 'Fastify Gateway', 'PostgreSQL + Prisma', 'Automated Security Suite'],
    },
    {
      id: 'codeez',
      code: '03',
      name: 'CodeEz',
      subtitle: 'Full-Stack Coding Practice Platform',
      oneLiner:
        'Interactive browser workspace enabling developers to browse algorithmic problems, write solutions, and execute code against backend evaluation APIs.',
      problem:
        'Practicing algorithmic problem-solving requires a responsive interface that seamlessly bridges problem discovery, code authoring, and backend execution feedback.',
      contribution:
        'Designed and implemented the full-stack React client pages for browsing coding challenges and running code directly against connected backend REST APIs.',
      features: [
        'Structured problem browsing and challenge discovery interface',
        'Integrated browser code execution workflow connected to backend APIs',
        'Clean full-stack React & REST API separation for rapid iteration',
      ],
      tools: ['React', 'REST APIs'],
      accent: '#2563EB',
      accentSecondary: '#00E5FF',
      themeVariant: 'codeez',
      architectureNodes: ['Problem Catalog UI', 'Code Execution View', 'REST API Layer', 'Backend Evaluator'],
    },
  ] as ProjectItem[],
  skillCategories: [
    {
      id: 'languages',
      code: 'SYS-01',
      label: 'Programming Languages',
      shortLabel: 'Languages',
      description: 'Core compiled, systems, web, and relational query languages.',
      accent: '#00E5FF',
      skills: ['Java', 'Python', 'C++', 'Rust', 'JavaScript', 'TypeScript', 'SQL'],
      activeTrack: {
        label: 'Learning & Building in Rust',
        url: 'https://github.com/Chaitanya-idk/Rust',
      },
    },
    {
      id: 'genai',
      code: 'SYS-02',
      label: 'AI / Machine Learning',
      shortLabel: 'GenAI & ML',
      description: 'Model adaptation, retrieval grounding, and multimodal API orchestration.',
      accent: '#7C3AED',
      skills: [
        'LLMs',
        'RAG',
        'Vision-Language Models',
        'LoRA/QLoRA Fine-tuning',
        'Prompt Engineering',
        'Vector Embeddings',
        'ChromaDB',
        'Hugging Face',
        'Anthropic API',
        'Gemini API',
      ],
    },
    {
      id: 'frontend',
      code: 'SYS-03',
      label: 'Frontend Development',
      shortLabel: 'Frontend',
      description: 'Type-safe component architectures and responsive styling systems.',
      accent: '#00E5FF',
      skills: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      code: 'SYS-04',
      label: 'Backend Development',
      shortLabel: 'Backend',
      description: 'High-throughput HTTP gateways, async Python services, and realtime sockets.',
      accent: '#2563EB',
      skills: ['Node.js', 'Express.js', 'Fastify', 'FastAPI', 'REST APIs', 'Socket.IO'],
    },
    {
      id: 'databases',
      code: 'SYS-05',
      label: 'Databases',
      shortLabel: 'Databases',
      description: 'Relational engines, type-safe ORMs, caching, and vector stores.',
      accent: '#10B981',
      skills: ['PostgreSQL', 'MySQL', 'Prisma', 'Redis', 'ChromaDB'],
    },
    {
      id: 'tools',
      code: 'SYS-06',
      label: 'Developer Tools & Testing',
      shortLabel: 'Dev Tools',
      description: 'Version control, collaborative workflows, and automated Python verification.',
      accent: '#F59E0B',
      skills: ['Git', 'GitHub', 'pytest'],
    },
    {
      id: 'cloud',
      code: 'SYS-07',
      label: 'Cloud / Deployment & Compute',
      shortLabel: 'Cloud',
      description: 'Certified AWS cloud architecture and GPU-accelerated model training.',
      accent: '#00E5FF',
      skills: ['AWS Solutions Architecture', 'Kaggle GPU'],
    },
  ] as SkillCategory[],
  experienceEntries: [
    {
      id: 'vit-ap',
      sector: 'experience',
      period: 'AUG 2023 — CURRENT',
      tag: 'ENGINEERING TRACK',
      title: 'B.Tech in Computer Science & Engineering (Core)',
      organization: 'Vellore Institute of Technology - Amaravati',
      summary:
        'Maintaining a 9.0/10.0 GPA while engineering full-stack applications and fine-tuned Generative AI systems grounded in core CS fundamentals.',
      highlights: [
        'GPA: 9.0 / 10.0 across core engineering curriculum',
        'Core Coursework: Data Structures, OOP with Java, DBMS, Operating Systems, Machine Learning',
        'Built SAGE (Qwen2.5-VL + RAG), VSChat (E2EE real-time chat), and CodeEz',
      ],
    },
    {
      id: 'csi-club',
      sector: 'experience',
      period: 'CAMPUS LEADERSHIP',
      tag: 'CSI CLUB',
      title: 'Active CSI Club Member',
      organization: 'Computer Society of India — VIT-AP Chapter',
      summary:
        'Collaborating with fellow student engineers to design, coordinate, and evaluate technical hackathons.',
      highlights: [
        'Contributed to hackathon problem design and event architecture',
        'Coordinated participant workflows and technical evaluation rounds',
      ],
    },
    {
      id: 'vikas-2024',
      sector: 'experience',
      period: '2024 EXPO',
      tag: 'HARDWARE × SOFTWARE',
      title: 'Water Purity Testing Project Presenter',
      organization: 'VIKAS 2024 Expo',
      summary:
        'Developed and presented a Water Purity Testing project demonstrating applied engineering and real-world diagnostics.',
      highlights: [
        'Engineered end-to-end Water Purity Testing prototype',
        'Presented technical methodology and live demonstration at VIKAS 2024 Expo',
      ],
    },
  ] as TimelineEntry[],
  achievements: [
    {
      id: 'aws-saa',
      sector: 'achievement',
      period: 'CREDLY VERIFIED',
      tag: 'CLOUD CERTIFICATION',
      title: 'AWS Certified Solutions Architect – Associate',
      organization: 'Amazon Web Services (AWS)',
      summary:
        'Validated proficiency in designing resilient, high-performing, secure, and cost-optimized distributed cloud architectures on AWS.',
      highlights: ['Verified digital credential hosted on Credly'],
      link: {
        label: 'View Credly Badge',
        url: 'https://www.credly.com/badges/47e3bb99-5391-4f5e-adb3-0f533633d227/public_url',
      },
    },
    {
      id: 'oracle-genai',
      sector: 'achievement',
      period: 'CERTIFIED',
      tag: 'GENERATIVE AI',
      title: 'Oracle Generative AI Certification',
      organization: 'Oracle',
      summary:
        'Certified in Generative AI foundations, Large Language Model architectures, RAG workflows, and enterprise LLM application patterns.',
      highlights: ['Official verified Oracle Generative AI credential'],
      link: {
        label: 'View Certificate',
        url: 'https://drive.google.com/file/d/1lE4EfmesACVqUpypTevzX-2ov_xP0n8n/view?usp=drive_link',
      },
    },
    {
      id: 'fiitjee-12th',
      sector: 'education',
      period: 'INTERMEDIATE (12TH)',
      tag: 'ACADEMIC MILESTONE',
      title: '92.2% — MPC Stream',
      organization: 'FIITJEE Junior College',
      summary: 'Strong analytical foundation in Mathematics, Physics, and Chemistry.',
      highlights: ['92.2% aggregate in Intermediate (12th) MPC'],
    },
    {
      id: 'vibgyor-10th',
      sector: 'education',
      period: '10TH GRADE',
      tag: 'PERFECT SCORE',
      title: '100% Academic Score',
      organization: 'VIBGYOR International School',
      summary: 'Achieved a perfect 100% score in 10th grade board examinations.',
      highlights: ['100% score in 10th Grade'],
    },
  ] as TimelineEntry[],
  navigation: [
    { num: '01', id: 'home', label: 'HOME', telemetry: 'LAUNCHPAD' },
    { num: '02', id: 'about', label: 'ABOUT', telemetry: 'DOSSIER' },
    { num: '03', id: 'projects', label: 'PROJECTS', telemetry: 'HANGAR' },
    { num: '04', id: 'tech-stack', label: 'TECH STACK', telemetry: 'ARSENAL' },
    { num: '05', id: 'experience', label: 'EXPERIENCE', telemetry: 'FLIGHT LOG' },
    { num: '06', id: 'achievements', label: 'ACHIEVEMENTS', telemetry: 'HONORS' },
    { num: '07', id: 'contact', label: 'CONTACT', telemetry: 'UPLINK' },
  ],
};
