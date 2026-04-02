export const education = [
  {
    title: "Post Graduate Diploma, Business Analytics",
    meta: "MacEwan University, Edmonton · 2021 – 2022",
  },
  {
    title: "Post Graduate Diploma, Project Management",
    meta: "MacEwan University, Edmonton · 2020 – 2021",
  },
  {
    title: "Bachelor of Computer Science",
    meta: "Punjab Technical University, India · 2014 – 2018",
  },
] as const;

export const projects = [
  {
    icon: "📚",
    title: "EdTech platform & LMS",
    meta: "ORU Remote · Production",
    desc: "React, GoEcho, Azure — 20K+ monthly requests, 100+ active members. Sessions, resources, mentorship bookings, Zoom / Vimeo / Eventbrite. Lazy loading, code splitting, PDF & video modules.",
    tags: ["React", "Go", "PostgreSQL", "Azure", "TDD"],
  },
  {
    icon: "🎫",
    title: "Internal ticket system",
    meta: "Defend Remote · Support tooling",
    desc: "React, TypeScript, Python FastAPI. Track, assign, and resolve support requests — cut average resolution from 72h to 43h. Heavy focus on RTL & Vitest quality.",
    tags: ["React", "TypeScript", "FastAPI", "Vitest"],
  },
  {
    icon: "🏗️",
    title: "Construction project management",
    meta: "Intra-Play Inc · Field software",
    desc: "React, TypeScript, MUI — daily work orders for supervisors. Redux architecture cut redundant API calls ~60%; faster loads for 30+ concurrent field users.",
    tags: ["React", "Redux", "MUI", "Node.js"],
  },
  {
    icon: "📊",
    title: "Marketplace & dashboards",
    meta: "CS Soft Solutions · Real-time metrics",
    desc: "React, Chart.js, Express, MongoDB. Sales dashboards and inventory; WCAG-minded UI with 95%+ accessibility scores on desktop and mobile.",
    tags: ["React", "Express", "MongoDB", "Chart.js"],
  },
] as const;

export const jobs = [
  {
    company: "ORU Remote",
    role: "Software Developer",
    period: "September 2024 – Present",
    location: "Remote",
    bullets: [
      "Built an EdTech platform (React, GoEcho, Azure) serving 20K+ monthly requests and 100+ active members, enabling resource access, 1:1 mentorship bookings, and weekly live sessions.",
      "Owned end-to-end design and implementation from PostgreSQL schemas for sessions and resources to UI and unit testing; led integrations with Zoom, Vimeo, and Eventbrite.",
      "Led frontend development of the LMS (PDF, Markdown, video modules) and improved load performance through lazy loading, code splitting, and image optimization.",
      "Implemented TDD, maintained Swagger/OpenAPI specs, enhanced CircleCI-based CI/CD with automated tests, and accelerated team onboarding ~30% while increasing code reliability.",
    ],
  },
  {
    company: "Defend Remote",
    role: "Software Developer",
    period: "June 2023 – February 2024",
    location: "Remote",
    bullets: [
      "Developed an internal ticket management system (React, TypeScript, Python FastAPI) to track, assign, and resolve technical support requests, reducing average resolution time from 72 hours to 43 hours.",
      "Participated in bi-weekly product planning with stakeholders to translate requirements into specs, surfacing constraints and reducing development rework ~30%.",
      "Built robust unit and integration tests with React Testing Library and Vitest for consistent quality.",
    ],
  },
  {
    company: "Intra-Play Inc",
    role: "Front-End Developer",
    period: "March 2022 – February 2023",
    location: "Edmonton, AB",
    bullets: [
      "Led frontend for a construction project management platform (React, TypeScript, MUI), helping supervisors track daily work orders and reducing reporting time ~30%.",
      "Integrated REST APIs (Node.js/Express) with efficient data fetching; reduced page load times ~50% for 30+ concurrent field users.",
      "Designed Redux-based state management for complex project data, cutting unnecessary API calls ~60%.",
    ],
  },
  {
    company: "CS Soft Solutions",
    role: "Software Engineer",
    period: "July 2018 – June 2019",
    location: "Mohali, India",
    bullets: [
      "Built a marketplace platform and sales dashboards (React, Chart.js, Express, MongoDB) for real-time inventory and performance metrics.",
      "Delivered responsive, WCAG-friendly UI with 95%+ accessibility scores across desktop and mobile.",
      "Facilitated standups and sprint retrospectives with a 3-person backend team to unblock delivery.",
    ],
  },
] as const;

export const stackGroups = [
  { heading: "Languages", items: ["TypeScript", "JavaScript", "Go", "Python"] },
  { heading: "Frontend", items: ["React", "Redux", "Material UI", "Mantine"] },
  { heading: "Testing", items: ["Vitest", "React Testing Library"] },
  { heading: "DevOps", items: ["Git", "Azure", "Docker", "CI/CD"] },
] as const;
