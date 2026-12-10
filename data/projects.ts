export type Project = {
  slug: string; title: string; client: string; period: string; role: string;
  summary: string; highlights: string[]; stack: string[]; featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "jmc-cms-finance-dashboards",
    title: "CMS, finance module and analytics dashboards",
    client: "Jammu Municipal Corporation, Govt. of J&K",
    period: "June 2026 – present",
    role: "Full stack developer",
    summary: "A role-based CMS, the finance module of a municipal e-governance platform, and MIS dashboards that span multiple urban local bodies.",
    highlights: [
      "Built a CMS with Admin and Sub-Admin roles so authorised officials can manage portal content.",
      "Shipped finance module features on a live government system and resolved critical production issues.",
      "Built MIS dashboards that query and aggregate backend data through Cube.js for financial reporting.",
    ],
    stack: ["React.js", "Node.js", "Express", "PostgreSQL", "Cube.js", "Docker"],
    featured: true,
  },
  {
    slug: "sujog-advertisement-hoarding",
    title: "Advertisement and hoarding module, platform migration",
    client: "SUJOG, Government of Odisha",
    period: "Sept 2026 – present",
    role: "Frontend developer",
    summary: "A module for a state-level urban governance platform, plus the migration of existing modules to a newer UI framework.",
    highlights: [
      "Developed and maintained the Advertisement and Hoarding module on a live system.",
      "Helped migrate modules from SUJOG 1 (DIGIT UI v1) to SUJOG 2 (DIGIT UI v2).",
      "Fixed bugs and supported live modules alongside the JMC engagement.",
    ],
    stack: ["React.js", "DIGIT UI v1 & v2", "JavaScript (ES6+)"],
    featured: true,
  },
  {
    slug: "kmc-civic-governance-platform",
    title: "Civic digital governance platform",
    client: "Kolkata Municipal Corporation",
    period: "June 2024 – May 2026",
    role: "Frontend developer",
    summary: "Led frontend work on 5+ modules of a large civic platform used across KMC departments.",
    highlights: [
      "Designed reusable UI components that work across multiple libraries, cutting code duplication by about 40%.",
      "Resolved critical production bugs and shipped features on live modules.",
      "Worked daily with clients, backend engineers and QA to deliver on time.",
    ],
    stack: ["React.js", "Node.js", "Material UI", "DIGIT", "AWS"],
    featured: true,
  },
];
