export const contact = {
  email: "tharunchava067@gmail.com",
  phone: "+91 9398604482",
  github: "https://github.com/tharun067",
  linkedin: "https://www.linkedin.com/in/tharun-chava-77a57930a/",
  resume: "/tharun_chava_resume.pdf",
};

export const projects = [
  {
    id: "clinsight",
    number: "01",
    title: "ClinSight",
    subtitle: "AI clinical decision-support RAG system",
    year: "2025",
    summary:
      "A full-stack clinical decision-support system combining patient data, medical documents, multimodal retrieval, and a medical knowledge graph.",
    problem:
      "Clinical information can be distributed across structured patient data, laboratory results, imaging, and medical documents. ClinSight brings those sources into a retrieval and reporting workflow.",
    contribution: [
      "Built a document-intelligence pipeline for OCR and structured extraction from lab, vitals, and imaging reports.",
      "Integrated text and image retrieval with BioBERT, BiomedCLIP, and FAISS.",
      "Connected a Neo4j knowledge graph using SNOMED CT concepts with clinical retrieval.",
      "Designed 50+ REST APIs for patients, labs, imaging, diagnostics, and audit logs, with JWT authentication and role-based access control.",
      "Orchestrated Groq/Mixtral for entity extraction and Gemini for diagnostic report generation.",
    ],
    flow: ["Clinical records", "OCR + extraction", "FAISS + Neo4j", "Report workflow"],
    technologies: [
      "FastAPI",
      "PostgreSQL",
      "FAISS",
      "Neo4j",
      "BioBERT",
      "BiomedCLIP",
      "Gemini",
      "Groq",
    ],
    note:
      "A software engineering project in a clinical domain; it is not presented as a clinically validated diagnostic product.",
  },
  {
    id: "deep-research",
    number: "02",
    title: "Deep Research Agent",
    subtitle: "Multi-agent research and report generation",
    year: "2025",
    summary:
      "A LangGraph workflow with specialized agents for clarification, supervision, research, and structured report generation.",
    problem:
      "Research questions often need clarification, source gathering, and synthesis. This project coordinates those steps in a multi-agent workflow.",
    contribution: [
      "Created specialized clarification, supervisor, research, and report-generation agents.",
      "Integrated Tavily for web search and multi-source information gathering.",
      "Used Gemini and Groq LLaMA across research steps, including parallel research execution.",
      "Generated reports in Markdown, PDF, and DOCX formats.",
    ],
    flow: ["Clarify", "Research agents", "Supervise", "Synthesize report"],
    technologies: ["LangGraph", "Gemini", "Groq LLaMA", "Tavily API", "Streamlit"],
  },
  {
    id: "repository-agent",
    number: "03",
    title: "Git Repository AI Agent",
    subtitle: "Code intelligence through repository-aware search",
    alternateName: "Previously presented as GitMind AI Assistant",
    year: "2025",
    summary:
      "A conversational code assistant that ingests Git repositories, indexes their contents, and answers questions using repository context.",
    problem:
      "Understanding an unfamiliar codebase requires locating relevant code and documentation. This project creates a searchable repository knowledge base for code-level questions.",
    contribution: [
      "Built repository ingestion, chunking, embedding, and ChromaDB storage workflows.",
      "Implemented semantic search and a context-aware conversational interface.",
      "Used LangGraph agent workflows to reason over repository code and documentation.",
      "Created a Streamlit UI with processing logs, conversation memory, and repository analytics.",
    ],
    flow: ["Git repository", "Ingest + chunk", "ChromaDB search", "Contextual answers"],
    technologies: ["LangChain", "LangGraph", "ChromaDB", "Streamlit"],
  },
];

export const capabilityGroups = [
  {
    title: "AI & intelligent systems",
    description: "Methods used to retrieve, interpret, and organize information.",
    items: ["Machine learning", "Deep learning", "NLP", "RAG", "Multi-agent systems", "OCR"],
    projects: ["clinsight", "deep-research", "repository-agent"],
  },
  {
    title: "LLMs & orchestration",
    description: "Models and frameworks used to coordinate language-model workflows.",
    items: ["LangChain", "LangGraph", "Gemini", "OpenAI", "LLaMA", "Groq", "Prompt engineering"],
    projects: ["clinsight", "deep-research", "repository-agent"],
  },
  {
    title: "Backend & APIs",
    description: "Application services, interfaces, and access control.",
    items: ["Python", "FastAPI", "Node.js", "REST APIs", "JWT", "Role-based access control"],
    projects: ["clinsight"],
  },
  {
    title: "Frontend & applications",
    description: "Interfaces for interactive software and AI workflows.",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "Streamlit"],
    projects: ["clinsight", "deep-research", "repository-agent"],
  },
  {
    title: "Data & databases",
    description: "Relational, graph, and vector data systems.",
    items: ["PostgreSQL", "MongoDB", "FAISS", "ChromaDB", "Neo4j", "Semantic search"],
    projects: ["clinsight", "repository-agent"],
  },
  {
    title: "Tools & engineering practice",
    description: "Development tools and adjacent areas listed in the resume.",
    items: ["Docker", "Git", "GitHub", "BeautifulSoup", "Selenium", "CI/CD (exposure)", "Agile collaboration"],
    projects: ["journey"],
  },
];

export const engineeringApproach = [
  {
    number: "01",
    title: "Understand the problem",
    description: "Clarify the user, the workflow, and the constraints before selecting a tool.",
  },
  {
    number: "02",
    title: "Map the system",
    description: "Identify the data, services, models, and interfaces that need to work together.",
  },
  {
    number: "03",
    title: "Build the connections",
    description: "Integrate the components into a usable application rather than stopping at an isolated demo.",
  },
  {
    number: "04",
    title: "Test and refine",
    description: "Check the workflow end to end, improve weak points, and make the result easier to use.",
  },
];

export const experience = [
  {
    type: "Professional experience",
    company: "TCS",
    role: "System Engineer",
    period: "November 2026 — Present",
    current: true,
    details: [],
  },
  {
    type: "Internship",
    company: "Baseel Partners",
    role: "Software Developer Intern",
    period: "November 2025 — October 9, 2026",
    current: false,
    details: [
      "Developed Selenium and BeautifulSoup scraping pipelines for a threat-intelligence platform.",
      "Worked on mechanisms for identifying malicious and phishing websites.",
      "Designed a tender automation system, including document processing and backend services for PDFs and structured metadata.",
      "Built AI-assisted tender requirement matching and bid-draft generation workflows.",
      "Contributed to debugging, optimization, and maintainability of production systems.",
    ],
  },
];

export const education = [
  {
    institution: "Malla Reddy University, Hyderabad",
    qualification: "B.Tech in Artificial Intelligence & Machine Learning",
    period: "2022 — 2026",
    result: "CGPA 9.06",
  },
  {
    institution: "Sri Chaitanya Junior College, Khammam",
    qualification: "Intermediate Education",
    period: "2020 — 2022",
    result: "98.3%",
  },
  {
    institution: "Millennium Talent School, Khammam",
    qualification: "Secondary School Certificate",
    period: "2020",
    result: "CGPA 10.0",
  },
];

export const certifications = [
  {
    id: "claude-certified-associate",
    title: "Claude Certified Associate",
    issuer: "Anthropic",
    verificationUrl: "https://www.credly.com/badges/8c64b8d5-226b-4156-b698-e6eb8b56ed19/public_url",
  },
  {
    id: "claude-certified-developer-foundation",
    title: "Claude Certified Developer – Foundation",
    issuer: "Anthropic",
    verificationUrl: "https://www.credly.com/badges/b1828a51-68e0-4327-abbc-9ed5aacf3088/public_url",
  },
  {
    id: "claude-certified-developer-professional",
    title: "Claude Certified Developer – Professional",
    issuer: "Anthropic",
    verificationUrl: "https://www.credly.com/badges/9ddd7e2b-1e1a-4559-b02c-3463795afbc6/public_url",
  },
  {
    id: "claude-certified-architect-foundation",
    title: "Claude Certified Architect – Foundation",
    issuer: "Anthropic",
    verificationUrl: "https://www.credly.com/badges/af1bd707-a870-42b6-a61c-5f4a11a2a39a/public_url",
  },
];

export const collaborationTopics = [
  "AI and ML applications",
  "Generative AI and agents",
  "Full-stack products",
  "Backend systems",
  "Automation workflows",
  "Open-source and research implementations",
];

export const navigatorQuestions = [
  "What projects has Tharun built?",
  "Explain ClinSight",
  "How does the Deep Research Agent work?",
  "What is the Git Repository AI Agent?",
  "What technologies does he work with?",
  "Has he built RAG applications?",
  "Has he worked with LangGraph and agents?",
  "What is his current role?",
  "How does he approach building a system?",
  "What would he like to collaborate on?",
  "What is his education background?",
  "How can I contact him?",
];

export const profileSummary =
  "Tharun Chava is a software engineer focused on AI applications, intelligent workflows, and end-to-end software systems. His project work connects models, data, APIs, and user interfaces.";
