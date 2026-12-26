import {
  capabilityGroups,
  certifications,
  contact,
  education,
  engineeringApproach,
  experience,
  profileSummary,
  projects,
} from "./portfolio.js";

const projectAnswer = (project) => ({
  text: `${project.title}: ${project.summary} Technologies listed for this project: ${project.technologies.join(", ")}.`,
  links: [{ label: "Explore this case study", href: `#${project.id}` }],
});

const projectById = (id) => projects.find((project) => project.id === id);

const containsAny = (text, values) => values.some((value) => text.includes(value));

export function answerPortfolioQuestion(question) {
  const text = question.trim().toLowerCase();

  if (!text) {
    return {
      text: "Try asking about a project, technologies, certifications, the engineering approach, professional experience, education, or collaboration.",
      links: [],
    };
  }

  if (containsAny(text, ["certification", "certificate", "credentials", "credly", "claude certified", "anthropic"])) {
    return {
      text: `Tharun has earned these Anthropic certifications: ${certifications.map(({ title }) => title).join(", ")}. You can verify each certificate on Credly.`,
      links: [
        ...certifications.map(({ title, verificationUrl }) => ({
          label: `Verify ${title}`,
          href: verificationUrl,
          external: true,
        })),
        { label: "View all certifications", href: "#certifications" },
      ],
    };
  }

  if (containsAny(text, ["clinsight", "clinical", "medical", "biobert", "biomedclip"])) {
    return projectAnswer(projectById("clinsight"));
  }

  if (containsAny(text, ["deep research", "research agent", "tavily", "multi-agent", "multi agent"])) {
    return projectAnswer(projectById("deep-research"));
  }

  if (containsAny(text, ["git repository", "gitmind", "code intelligence", "repository agent", "codebase"])) {
    return projectAnswer(projectById("repository-agent"));
  }

  if (containsAny(text, ["rag", "retrieval augmented"])) {
    return projectAnswer(projectById("clinsight"));
  }

  if (containsAny(text, ["langgraph", "agent", "agents", "multi-agent", "multi agent"])) {
    const research = projectById("deep-research");
    const repositoryAgent = projectById("repository-agent");
    return {
      text: `The portfolio describes agent workflows in ${research.title} (${research.technologies.join(", ")}) and ${repositoryAgent.title} (${repositoryAgent.technologies.join(", ")}).`,
      links: [
        { label: "Deep Research case study", href: `#${research.id}` },
        { label: "Repository Agent case study", href: `#${repositoryAgent.id}` },
      ],
    };
  }

  if (containsAny(text, ["full-stack", "full stack", "frontend", "front-end"])) {
    return {
      text: "The resume describes full-stack application work and lists React, Next.js, FastAPI, Node.js, and Streamlit. ClinSight is identified as a full-stack project.",
      links: [{ label: "Explore ClinSight", href: "#clinsight" }],
    };
  }

  if (containsAny(text, ["collaborat", "open source", "open-source", "interested in", "connect"])) {
    return {
      text: `Tharun is open to discussing collaborative work in AI/ML, generative AI, agents, full-stack applications, backend systems, automation, open-source, and research-oriented implementations. ${profileSummary}`,
      links: [{ label: "Start a conversation", href: "#contact" }],
    };
  }

  if (containsAny(text, ["project", "projects", "built", "builds"])) {
    return {
      text: projects.map((project) => `${project.title} — ${project.subtitle}.`).join(" "),
      links: [{ label: "View selected projects", href: "#projects" }],
    };
  }

  if (containsAny(text, ["technology", "technologies", "tech stack", "skills", "framework", "database", "experience with"])) {
    return {
      text: capabilityGroups
        .map((group) => `${group.title}: ${group.items.join(", ")}.`)
        .join(" "),
      links: [{ label: "View technical capabilities", href: "#capabilities" }],
    };
  }

  if (containsAny(text, ["approach", "how does", "how do", "process", "systems thinker", "problem"])) {
    return {
      text: engineeringApproach
        .map((step) => `${step.number}. ${step.title}: ${step.description}`)
        .join(" "),
      links: [{ label: "See the engineering approach", href: "#approach" }],
    };
  }

  if (containsAny(text, ["tcs", "current role", "currently", "professional background", "experience", "baseel", "intern"])) {
    return {
      text: experience
        .map((item) => `${item.role} at ${item.company}, ${item.period}.${item.details.length ? ` ${item.details.join(" ")}` : ""}`)
        .join(" "),
      links: [{ label: "View professional journey", href: "#journey" }],
    };
  }

  if (containsAny(text, ["education", "university", "degree", "college", "cgpa"])) {
    return {
      text: education
        .map((item) => `${item.qualification} at ${item.institution}, ${item.period}; ${item.result}.`)
        .join(" "),
      links: [{ label: "View education", href: "#education" }],
    };
  }

  if (containsAny(text, ["contact", "email", "phone", "call", "linkedin", "github", "reach"])) {
    return {
      text: `You can email Tharun at ${contact.email} or call him at ${contact.phone}, or connect through LinkedIn and GitHub.`,
      links: [
        { label: "Email", href: `mailto:${contact.email}` },
        { label: "Call", href: `tel:${contact.phone.replace(/\s+/g, "")}` },
        { label: "LinkedIn", href: contact.linkedin, external: true },
        { label: "GitHub", href: contact.github, external: true },
      ],
    };
  }

  if (containsAny(text, ["about", "who is", "profile", "focus", "interests"])) {
    return {
      text: `${profileSummary} He is currently a System Engineer at TCS, having joined in November 2026.`,
      links: [{ label: "Read the introduction", href: "#about" }],
    };
  }

  return {
    text: "I don’t have a confirmed answer to that in this portfolio. You can explore the project case studies or contact Tharun directly.",
    links: [
      { label: "Explore projects", href: "#projects" },
      { label: "Contact Tharun", href: "#contact" },
    ],
  };
}
