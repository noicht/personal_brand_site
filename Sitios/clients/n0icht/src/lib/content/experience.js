// @ts-check
/**
 * Experiencia: una línea de tiempo orientada a resultados. Las empresas, los clientes y los
 * años son datos confirmados; roles, resúmenes, resultados y stacks son placeholders.
 */

/** @type {import("./types.js").ExperienceContent} */
export const experience = {
  id: "experience",
  title: "Experience",
  lead: "Outcomes first. Titles second.",
  forLabel: "for",
  presentLabel: "present",
  outcomesLabel: "Outcomes",
  stackLabel: "Stack",
  entries: [
    {
      id: "baufest",
      company: "Baufest",
      client: "BBVA",
      role: "Software Engineer",
      start: "2025",
      end: "2026",
      summary: "Designed and delivered backend services and fullstack HR workflows for a banking platform used across a 6,000-employee organization.",
      outcomes: [
        "Centralized employee workflows: leave, overtime, delegations, compensation and budgeting into a unified, traceable platform.",
        "Owned the Budget Automation module end-to-end: frontend, backend, business logic and database integration.",
        "Fixed legacy CI/CD failures that forced manual artifact deployments, restoring automated delivery across project instances.",
        "Replaced duplicated implementations with reusable modules, simplifying business logic and reducing maintenance overhead.",
        "Built tested application flows covering edge cases, failure paths and integrations, enforcing >80% test coverage with Pytest, Vitest, SonarQube and Chimera.",
        "Codified banking frontend patterns into an AI-assisted development workflow, accelerating consistent UI implementation."
      ],
      stack: ["Python", "Java", "Flask", "Vue 3", "Pytest", "Vitest", "Cloud Build", "Jenkins", "SonarQube", "CI/CD", "AI"],
      
    },
    {
      id: "janos",
      company: "Jano's Eventos",
      role: "Software Engineer",
      start: "2024",
      end: "2024",
      summary: "Re-engineered a fragile PHP 5 event-management platform into a modular Python architecture, making it faster, maintainable and reproducible.",
      outcomes: [
        "Rebuilt legacy backend services with Python and Flask, improving API response times by ~25–35%.",
        "Decomposed tightly coupled functionality into microservices, replacing an unreliable legacy architecture.",
        "Containerized application services and dependencies with Docker Compose, reducing developer environment setup from several hours to under 20 minutes.",
        "Introduced GitHub Actions CI/CD workflows, replacing error-prone manual deployment processes with repeatable validation and delivery.",
        "Reverse-engineered undocumented PHP business logic, translating legacy behavior into maintainable services with minimal existing documentation.",
        "Worked directly with the product owner to clarify requirements, communicate technical constraints and deliver the platform modernization."
      ],
      stack: ["Python", "Flask", "PHP", "PostgreSQL", "Docker", "Docker Compose", "GitHub Actions", "Microservices"],
      
    },
    {
      id: "nodus",
      company: "Nodus Company",
      role: "Fullstack Developer",
      start: "2021",
      end: "2024",
      summary: "Built and maintained customer-facing platforms and backend services across banking, e-commerce, accommodation and digital products.",
      outcomes: [
        "Automated repetitive ICBC QA checks with Python, Selenium and Playwright, reducing daily validation from a full workday to 1–2 hours and saving 10+ hours of manual QA work weekly.",
        "Took Issue Colors from a blank repository to a customer-facing production website, delivering its frontend and interactive video tutorial experience.",
        "Modernized ICBC's credit-card benefits experience, building responsive interfaces resilient to dynamically changing content and image dimensions.",
        "Extended Cowanners' GraphQL backend, independently implementing API functionality while learning the technology mid-project.",
        "Built Python automation tools and backend services across enterprise and customer-facing applications, reducing repetitive manual work and supporting product delivery.",
        "Collaborated across development and QA teams, delivering features, troubleshooting production issues and maintaining existing applications."
      ],
      stack: ["Python", "Node.js", "Express.js", "NestJS", "GraphQL", "MongoDB", "MySQL", "Selenium", "Playwright", "Jest", "GCP", "Automation"],
      
    },
  ],
};
