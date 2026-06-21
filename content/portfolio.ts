export type ProjectLink = {
  label: string;
  href: string | null;
};

export type Project = {
  number: string;
  title: string;
  description: string;
  detail: string;
  technologies: string[];
  links: ProjectLink[];
  metrics?: { label: string; value: string }[];
};

// CUSTOMIZE: Replace the placeholder identity and contact links before publishing.
export const siteConfig = {
  name: "Your Name",
  initials: "YN",
  location: "Lithuania",
  email: "your.email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Notes", href: "#notes" },
  { label: "Skills", href: "#skills" },
  { label: "Timeline", href: "#timeline" },
];

// CUSTOMIZE: Add real URLs when each project or write-up is ready to share.
export const projects: Project[] = [
  {
    number: "01",
    title: "University Admissions Planner",
    description:
      "A tool that helps Lithuanian students estimate university options based on grades, exam results, and study goals.",
    detail:
      "The first version is focused on making entry requirements easier to compare without turning a complicated decision into a black box.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Python"],
    metrics: [
      { label: "Users", value: "coming soon" },
      { label: "Status", value: "MVP in progress" },
    ],
    links: [
      { label: "Live Demo", href: null },
      { label: "GitHub", href: null },
      { label: "Case Study", href: null },
    ],
  },
  {
    number: "02",
    title: "Algorithm Visualizer",
    description:
      "Interactive visualizations for sorting, graph search, and pathfinding algorithms.",
    detail:
      "Built to understand each algorithm step by step, including the decisions that are usually hidden behind a final result.",
    technologies: ["React", "TypeScript", "Canvas / SVG"],
    links: [
      { label: "Live Demo", href: null },
      { label: "GitHub", href: null },
    ],
  },
  {
    number: "03",
    title: "Engineering Data Dashboard",
    description:
      "A dashboard for collecting, visualizing, and analyzing sensor or performance data.",
    detail:
      "An exploration of reliable data pipelines and interfaces that make measurements readable at a glance.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Chart.js"],
    links: [
      { label: "Live Demo", href: null },
      { label: "GitHub", href: null },
    ],
  },
];

export const notes = [
  {
    title: "How I built my admissions planner MVP",
    excerpt:
      "Turning changing admissions rules into a data model, then deciding what the first useful version actually needs.",
    readingTime: "5 min read",
  },
  {
    title: "What I learned from implementing pathfinding algorithms",
    excerpt:
      "A practical comparison of breadth-first search, Dijkstra’s algorithm, and A* after visualizing every step.",
    readingTime: "6 min read",
  },
  {
    title: "Designing software that is useful, not just impressive",
    excerpt:
      "Notes on narrowing a project, listening for real friction, and choosing clarity over a longer feature list.",
    readingTime: "4 min read",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "PostgreSQL"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Vercel", "Supabase"],
  },
  {
    title: "Computer Science",
    skills: [
      "Algorithms",
      "Data structures",
      "Problem solving",
      "Systems thinking",
    ],
  },
];

export const timeline = [
  {
    year: "2026",
    title: "Building a focused technical portfolio",
    description:
      "Developing practical projects, writing down the trade-offs, and improving each version through feedback.",
  },
  {
    year: "2026",
    title: "Preparing university applications",
    description:
      "Researching Computer Science and Engineering programmes and assembling work that shows how I approach problems.",
  },
  {
    year: "Future",
    title: "Research and deeper engineering work",
    description:
      "Contributing to open-source software, learning from research, and building projects that connect software with real systems.",
  },
];
