export type Skill = {
  name: string;
  context: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    skills: [
      { name: "Penetration Testing", context: "Network & Web Application" },
      { name: "Zero Trust Architecture", context: "mTLS, Identity Proxies" },
      { name: "Incident Response", context: "Threat triage & hunting" },
      { name: "Vulnerability Research", context: "Logic flaws & zero-days" },
      { name: "Burp Suite", context: "Professional edition automation" },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    skills: [
      { name: "Python", context: "Exploit automation & AI scripting" },
      { name: "TypeScript", context: "Type-safe robust applications" },
      { name: "Java", context: "Object-oriented systems & backend" },
      { name: "DSA", context: "Algorithms & problem solving" },
      { name: "DBMS using PGadmin", context: "Database design & administration" },
      { name: "Bash", context: "System administration & tooling" },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    skills: [
      { name: "React / Next.js", context: "App Router & SSR architecture" },
      { name: "Django & DRF", context: "Secure REST APIs & Backend" },
      { name: "JavaScript", context: "Dynamic frontend & scripting" },
      { name: "CSS & Tailwind", context: "Fluid responsive interfaces" },
      { name: "Docker & Deployment", context: "Containerized cloud architecture" },
      { name: "Project Managing", context: "Agile delivery & milestones" },
      { name: "Planning & Architecture", context: "Technical design & scoping" },
      { name: "Team Leading", context: "Code stewardship & guidance" },
    ],
  },
  {
    id: "ai",
    title: "AI Systems",
    skills: [
      { name: "Large Language Models", context: "Integration & prompt engineering" },
      { name: "Agentic AI", context: "Multi-agent workflows & tooling" },
      { name: "Ollama", context: "Local LLM execution & orchestration" },
      { name: "n8n", context: "Workflow automation engines" },
      { name: "AI Automation", context: "Autonomous agent operations" },
      { name: "Vector Databases", context: "Semantic search & RAG" },
    ],
  },
];
