import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "trustgrid",
    title: "TrustGrid",
    subtitle: "Zero-trust network defense architecture.",
    year: "2024",
    status: "featured",
    category: "product-security",
    disciplines: ["Architecture", "Cryptography", "Network Security"],
    summary: "TrustGrid is an enterprise-scale zero-trust framework designed to mitigate lateral movement during an active breach. It dynamically shifts access policies based on real-time threat intelligence.",
    problem: "Traditional perimeter-based security fails immediately once an internal node is compromised, allowing attackers unfettered lateral movement across the infrastructure.",
    approach: [
      "Implemented identity-aware proxies intercepting all intra-service traffic.",
      "Engineered cryptographic identity verification using mutual TLS (mTLS).",
      "Integrated machine learning anomaly detection to instantly revoke credentials of compromised microservices.",
      "Designed and deployed an automated VAPT checking and email sending system to report real-time security health."
    ],
    outcomes: [
      { label: "Dwell Time", value: "-84%", context: "Reduction in simulated attacker dwell time." },
      { label: "Latency", value: "<12ms", context: "Overhead per verified request." }
    ],
    stack: ["Go", "Kubernetes", "Istio", "PostgreSQL", "React"],
    role: ["Lead Security Architect", "Full Stack Developer"],
    links: [
      { label: "View Architecture", href: "#", type: "report" }
    ],
    media: [
      { src: "/projects/trustgrid/Trustgrid1.png", alt: "TrustGrid Dashboard Reveal", kind: "image", priority: true },
      { src: "/projects/trustgrid/Trustgrid2.png", alt: "TrustGrid Scan Configuration", kind: "image" },
      { src: "/projects/trustgrid/Trustgrid3.png", alt: "TrustGrid Vulnerability Analysis & Security Reports", kind: "image" },
      { src: "/projects/trustgrid/Trustgrid4.png", alt: "TrustGrid Results & Network Topology", kind: "image" }
    ],
    seo: {
      title: "TrustGrid | Darshit Ayar",
      description: "Zero-trust network defense architecture."
    }
  },
  {
    slug: "chakra-x",
    title: "Chakra X",
    subtitle: "Autonomous threat hunting agent.",
    year: "2025",
    status: "featured",
    category: "research",
    disciplines: ["AI / LLMs", "Threat Intelligence", "Automation"],
    summary: "An autonomous agent powered by large language models that continually monitors infrastructure logs to reason about state anomalies, hunting for threats that signature-based systems miss.",
    problem: "Security Operations Centers (SOC) suffer from extreme alert fatigue, missing sophisticated, slow-moving threats hidden within millions of benign log events.",
    approach: [
      "Deployed highly specialized, fine-tuned transformer models trained on offensive security methodologies.",
      "Built a secure sandbox environment allowing the agent to run investigative scripts autonomously.",
      "Designed an editorial, high-signal dashboard to present findings to human analysts rather than raw data."
    ],
    outcomes: [
      { label: "False Positives", value: "0.2%", context: "Unprecedented accuracy in threat detection." },
      { label: "Triage Speed", value: "7s", context: "Average time to generate a human-readable threat narrative." }
    ],
    stack: ["Python", "PyTorch", "Next.js", "TailwindCSS", "Framer Motion"],
    role: ["AI Researcher", "Frontend Engineer"],
    links: [
      { label: "Read Research", href: "#", type: "writeup" }
    ],
    media: [
      { src: "/projects/chakrax/ChakraX1.png", alt: "Chakra X Main Dashboard Reveal", kind: "image", priority: true },
      { src: "/projects/chakrax/ChakraX2.png", alt: "Chakra X Physical & Wellness Module Insights", kind: "image" },
      { src: "/projects/chakrax/ChakraX3.png", alt: "Chakra X Unified Security & Triage Analysis Interface", kind: "image" }
    ],
    seo: {
      title: "Chakra X | Darshit Ayar",
      description: "Autonomous threat hunting agent."
    }
  },
  {
    slug: "portswigger",
    title: "PortSwigger Labs",
    subtitle: "Journey through elite web vulnerabilities.",
    year: "2023",
    status: "featured",
    category: "red-team",
    disciplines: ["Penetration Testing", "Web Exploitation", "Vulnerability Research"],
    summary: "A continuous chronicle of solving PortSwigger's Web Security Academy labs. This project serves as a deeply technical archive proving capability across SQL injection, XSS, SSRF, and complex business logic flaws.",
    problem: "Proving offensive capability requires more than certifications; it demands documented, rigorous execution against complex, real-world vulnerabilities.",
    approach: [
      "Systematically mapped out attack vectors for complex multi-step exploits.",
      "Automated the discovery process using Burp Suite Professional and custom Python tooling.",
      "Documented execution paths with editorial clarity, bridging the gap between offensive execution and defensive remediation."
    ],
    outcomes: [
      { label: "Labs Cleared", value: "10+", context: "Across all difficulty levels." },
      { label: "Scripts", value: "45", context: "Custom exploit scripts authored." }
    ],
    stack: ["Burp Suite", "Python", "JavaScript", "Bash"],
    role: ["Security Researcher"],
    links: [
      { label: "View Writeups", href: "#", type: "writeup" }
    ],
    media: [
      { src: "/projects/portswigger/Lab1.png", alt: "Web Vulnerability Security Learning Journey", kind: "image", priority: true },
      { src: "/projects/portswigger/Lab2.png", alt: "Burp Suite Integration & Progress Monitoring", kind: "image" },
      { src: "/projects/portswigger/lab03_oracle_version.png", alt: "Oracle Database SQL Injection Exploit Demo", kind: "image" },
      { src: "/projects/portswigger/lab04_reflected_xss_html_context_alert.png", alt: "Reflected XSS Execution Proof in HTML Context", kind: "image" }
    ],
    seo: {
      title: "PortSwigger Labs | Darshit Ayar",
      description: "Journey through elite web vulnerabilities."
    }
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.status === "featured");
}
