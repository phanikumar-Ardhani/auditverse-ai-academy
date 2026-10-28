// DEMO DATA — illustrative sample content for the UI prototype.
// Not a complete, verified or official regulatory/certification library.
// Replace with a backend data source later (keep these types as the contract).

export type Level = "Beginner" | "Intermediate" | "Advanced";
export type Course = { id: string; title: string; track: string; level: Level; lessons: number; hours: number; progress: number; summary: string };

export const courseTracks = ["All", "ITGC", "ITAC", "IT Audit", "Cybersecurity", "Risk Management", "AI Governance"] as const;

export const courses: Course[] = [
  { id: "itgc-101", title: "ITGC Foundations: Access, Change & Operations", track: "ITGC", level: "Beginner", lessons: 14, hours: 6, progress: 72, summary: "Understand the four core ITGC domains and how auditors test them." },
  { id: "itgc-201", title: "Logical Access Reviews in Practice", track: "ITGC", level: "Intermediate", lessons: 10, hours: 4, progress: 30, summary: "User access recertification, privileged access and segregation of duties." },
  { id: "itac-101", title: "Application Controls & Automated Checks", track: "ITAC", level: "Intermediate", lessons: 12, hours: 5, progress: 45, summary: "Input, processing and output controls with test-of-one approaches." },
  { id: "itac-201", title: "Interface & Report Reliability (IPE)", track: "ITAC", level: "Advanced", lessons: 8, hours: 4, progress: 0, summary: "Validate completeness and accuracy of system-generated information." },
  { id: "ita-101", title: "IT Audit Lifecycle: Planning to Reporting", track: "IT Audit", level: "Beginner", lessons: 16, hours: 7, progress: 100, summary: "Scoping, risk assessment, fieldwork, findings and reporting." },
  { id: "ita-201", title: "Sampling & Evidence Sufficiency", track: "IT Audit", level: "Intermediate", lessons: 9, hours: 3, progress: 10, summary: "Choose sample sizes and judge whether evidence is sufficient and appropriate." },
  { id: "cy-101", title: "Cybersecurity Essentials for Auditors", track: "Cybersecurity", level: "Beginner", lessons: 15, hours: 6, progress: 55, summary: "Threats, controls and the language of security teams." },
  { id: "cy-201", title: "Cloud Security Control Assessment", track: "Cybersecurity", level: "Advanced", lessons: 11, hours: 5, progress: 0, summary: "Shared responsibility, IAM, logging and configuration review." },
  { id: "rm-101", title: "Enterprise & IT Risk Management", track: "Risk Management", level: "Beginner", lessons: 10, hours: 4, progress: 20, summary: "Risk identification, appetite, scoring and treatment." },
  { id: "rm-201", title: "Third-Party & Vendor Risk", track: "Risk Management", level: "Intermediate", lessons: 8, hours: 3, progress: 0, summary: "Due diligence, SOC reports and ongoing vendor monitoring." },
  { id: "ai-101", title: "AI Governance Fundamentals", track: "AI Governance", level: "Beginner", lessons: 12, hours: 5, progress: 38, summary: "Principles, accountability structures and AI inventories." },
  { id: "ai-201", title: "Auditing Machine Learning Systems", track: "AI Governance", level: "Advanced", lessons: 13, hours: 6, progress: 0, summary: "Model lifecycle controls, data lineage, monitoring and bias testing." },
];

export type Framework = { id: string; name: string; full: string; category: string; publisher: string; focus: string; tags: string[] };
export const frameworkCategories = ["All", "Governance", "Security", "Privacy", "Financial Controls", "AI"] as const;
export const frameworks: Framework[] = [
  { id: "cobit", name: "COBIT 2019", full: "Control Objectives for Information and Related Technologies", category: "Governance", publisher: "ISACA", focus: "Governance and management of enterprise IT.", tags: ["IT governance", "objectives"] },
  { id: "iso27001", name: "ISO/IEC 27001", full: "Information Security Management Systems — Requirements", category: "Security", publisher: "ISO/IEC", focus: "Establishing and improving an ISMS, with Annex A controls.", tags: ["ISMS", "certifiable"] },
  { id: "nist-csf", name: "NIST CSF 2.0", full: "NIST Cybersecurity Framework", category: "Security", publisher: "NIST", focus: "Govern, Identify, Protect, Detect, Respond, Recover.", tags: ["cyber risk", "outcomes"] },
  { id: "nist-80053", name: "NIST SP 800-53", full: "Security and Privacy Controls for Information Systems", category: "Security", publisher: "NIST", focus: "Detailed control catalogue for systems and organisations.", tags: ["control catalogue"] },
  { id: "sox", name: "SOX", full: "Sarbanes-Oxley Act (Sections 302 & 404)", category: "Financial Controls", publisher: "U.S. Congress", focus: "Internal control over financial reporting (ICFR).", tags: ["ICFR", "ITGC"] },
  { id: "coso", name: "COSO Internal Control", full: "COSO Internal Control — Integrated Framework", category: "Financial Controls", publisher: "COSO", focus: "Five components and 17 principles of internal control.", tags: ["internal control"] },
  { id: "soc2", name: "SOC 2", full: "System and Organization Controls 2", category: "Security", publisher: "AICPA", focus: "Trust Services Criteria for service organisations.", tags: ["attestation", "TSC"] },
  { id: "gdpr", name: "GDPR", full: "General Data Protection Regulation", category: "Privacy", publisher: "European Union", focus: "Protection of personal data of individuals in the EU.", tags: ["privacy", "regulation"] },
  { id: "ai-rmf", name: "NIST AI RMF 1.0", full: "AI Risk Management Framework", category: "AI", publisher: "NIST", focus: "Govern, Map, Measure, Manage AI risks.", tags: ["AI risk", "trustworthy AI"] },
  { id: "iso42001", name: "ISO/IEC 42001", full: "AI Management System — Requirements", category: "AI", publisher: "ISO/IEC", focus: "Management system for responsible AI.", tags: ["AIMS", "certifiable"] },
  { id: "eu-ai-act", name: "EU AI Act", full: "European Union Artificial Intelligence Act", category: "AI", publisher: "European Union", focus: "Risk-based obligations for AI systems.", tags: ["regulation", "high-risk AI"] },
  { id: "pci", name: "PCI DSS v4.0", full: "Payment Card Industry Data Security Standard", category: "Security", publisher: "PCI SSC", focus: "Protecting cardholder data environments.", tags: ["payments"] },
  { id: "iso31000", name: "ISO 31000", full: "Risk Management — Guidelines", category: "Governance", publisher: "ISO", focus: "Principles and process for managing risk.", tags: ["risk"] },
  { id: "itil", name: "ITIL 4", full: "IT Infrastructure Library", category: "Governance", publisher: "PeopleCert / AXELOS", focus: "IT service management practices.", tags: ["ITSM"] },
];

export type Term = { term: string; full: string; definition: string; synonyms: string[]; example: string; area: string };
export const terms: Term[] = [
  { term: "ITGC", full: "IT General Controls", definition: "Controls over the IT environment that support the reliable operation of applications.", synonyms: ["General IT controls"], example: "Quarterly user access reviews over the ERP are an ITGC.", area: "IT Audit" },
  { term: "ITAC", full: "IT Application Controls", definition: "Automated controls embedded within an application to ensure data integrity.", synonyms: ["Automated controls"], example: "A three-way match before invoice payment.", area: "IT Audit" },
  { term: "SoD", full: "Segregation of Duties", definition: "Dividing critical tasks among people to reduce fraud or error risk.", synonyms: ["Separation of duties"], example: "The person creating vendors cannot approve payments.", area: "Controls" },
  { term: "IPE", full: "Information Produced by the Entity", definition: "Reports or data generated by the auditee and used as audit evidence.", synonyms: ["System-generated reports"], example: "Testing completeness of a terminated-users report.", area: "IT Audit" },
  { term: "RBAC", full: "Role-Based Access Control", definition: "Access granted according to job role instead of individual assignment.", synonyms: ["Role-based security"], example: "All AP clerks share the 'AP_Clerk' role.", area: "Security" },
  { term: "MFA", full: "Multi-Factor Authentication", definition: "Authentication using two or more independent factors.", synonyms: ["2FA (two factors)", "Strong authentication"], example: "Password plus authenticator app for VPN access.", area: "Security" },
  { term: "Prompt Injection", full: "—", definition: "Crafted input that manipulates an AI model into ignoring instructions or leaking data.", synonyms: ["Jailbreak (related)"], example: "A hidden instruction in a web page alters an AI assistant's output.", area: "AI Security" },
  { term: "Model Drift", full: "—", definition: "Degradation of model performance as real-world data changes over time.", synonyms: ["Concept drift", "Data drift"], example: "A fraud model's precision drops after a new payment channel launches.", area: "AI Governance" },
  { term: "RCSA", full: "Risk and Control Self-Assessment", definition: "Process where business units assess their own risks and controls.", synonyms: ["CSA"], example: "Annual RCSA workshop for the treasury function.", area: "Risk" },
  { term: "DPIA", full: "Data Protection Impact Assessment", definition: "Assessment of privacy risks for high-risk processing activities.", synonyms: ["PIA (related)"], example: "Required before deploying biometric attendance systems.", area: "Privacy" },
  { term: "SIEM", full: "Security Information and Event Management", definition: "Platform aggregating and correlating security logs for detection.", synonyms: ["Log management (related)"], example: "Alerts on multiple failed admin logins.", area: "Security" },
  { term: "Compensating Control", full: "—", definition: "An alternative control that reduces risk when a primary control is absent or deficient.", synonyms: ["Mitigating control"], example: "Detective review of admin activity where SoD cannot be enforced.", area: "Controls" },
];

export type Cert = { id: string; name: string; full: string; body: string; domains: string[]; progress: number; level: Level };
export const certifications: Cert[] = [
  { id: "cisa", name: "CISA", full: "Certified Information Systems Auditor", body: "ISACA", domains: ["Audit Process", "Governance & Management of IT", "Acquisition & Implementation", "Operations & Resilience", "Protection of Information Assets"], progress: 42, level: "Intermediate" },
  { id: "cia", name: "CIA", full: "Certified Internal Auditor", body: "The IIA", domains: ["Essentials of Internal Auditing", "Practice of Internal Auditing", "Business Knowledge"], progress: 15, level: "Intermediate" },
  { id: "cissp", name: "CISSP", full: "Certified Information Systems Security Professional", body: "ISC2", domains: ["Security & Risk Mgmt", "Asset Security", "Security Architecture", "Network Security", "IAM", "Assessment & Testing", "Security Operations", "Software Security"], progress: 0, level: "Advanced" },
  { id: "cc", name: "ISC2 CC", full: "Certified in Cybersecurity", body: "ISC2", domains: ["Security Principles", "BC/DR & IR", "Access Controls", "Network Security", "Security Operations"], progress: 64, level: "Beginner" },
  { id: "crisc", name: "CRISC", full: "Certified in Risk and Information Systems Control", body: "ISACA", domains: ["Governance", "IT Risk Assessment", "Risk Response & Reporting", "IT & Security"], progress: 0, level: "Advanced" },
  { id: "aigp", name: "AIGP", full: "Artificial Intelligence Governance Professional", body: "IAPP", domains: ["AI Foundations", "Laws & Standards", "AI Lifecycle Governance"], progress: 8, level: "Intermediate" },
];

export type Scenario = { id: string; title: string; client: string; area: string; difficulty: Level; progress: number; steps: { name: string; done: boolean }[]; brief: string };
export const scenarios: Scenario[] = [
  { id: "s1", title: "Quarterly User Access Review", client: "Northwind Retail (fictional)", area: "ITGC — Access", difficulty: "Beginner", progress: 60, brief: "Assess whether ERP access recertification was performed completely and timely.",
    steps: [{ name: "Planning & scoping", done: true }, { name: "Evidence review", done: true }, { name: "Control testing", done: true }, { name: "Findings", done: false }, { name: "Remediation", done: false }] },
  { id: "s2", title: "Change Management to Production", client: "Contoso Bank (fictional)", area: "ITGC — Change", difficulty: "Intermediate", progress: 20, brief: "Test whether production changes were approved, tested and segregated.",
    steps: [{ name: "Planning & scoping", done: true }, { name: "Evidence review", done: false }, { name: "Control testing", done: false }, { name: "Findings", done: false }, { name: "Remediation", done: false }] },
  { id: "s3", title: "GenAI Chatbot Governance Review", client: "Fabrikam Health (fictional)", area: "AI Governance", difficulty: "Advanced", progress: 0, brief: "Evaluate controls over a customer-facing LLM assistant, including prompt injection defences.",
    steps: [{ name: "Planning & scoping", done: false }, { name: "Evidence review", done: false }, { name: "Control testing", done: false }, { name: "Findings", done: false }, { name: "Remediation", done: false }] },
];

export const labModules = [
  { id: "gov", title: "AI Governance", desc: "Policies, roles, AI inventories and accountability models.", topics: ["AI policy", "RACI", "AI inventory", "Ethics board"] },
  { id: "mrm", title: "Model Risk Management", desc: "Validation, monitoring and lifecycle controls for models.", topics: ["Validation", "Drift monitoring", "Explainability", "Model tiering"] },
  { id: "pi", title: "Prompt Injection", desc: "Direct and indirect injection, data exfiltration and defences.", topics: ["Direct injection", "Indirect injection", "Guardrails", "Output filtering"] },
  { id: "sec", title: "AI Security", desc: "Threats to AI systems across data, model and supply chain.", topics: ["Data poisoning", "Model theft", "Supply chain", "Access to models"] },
  { id: "reg", title: "Regulatory Compliance", desc: "Mapping AI obligations to controls and evidence.", topics: ["EU AI Act", "ISO/IEC 42001", "NIST AI RMF", "Record keeping"] },
];

export const upcomingTasks = [
  { title: "Finish 'Logical Access Reviews' lesson 4", due: "Today", course: "ITGC" },
  { title: "CISA Domain 1 practice quiz", due: "Tomorrow", course: "Certification" },
  { title: "Draft findings — User Access Review", due: "Fri", course: "Simulator" },
  { title: "Read NIST AI RMF 'Map' function", due: "Next week", course: "AI Governance" },
];
