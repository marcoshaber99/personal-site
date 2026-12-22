export const about: string =
  "Full-stack developer building AI-native products: LLM agents with tool calling, RAG pipelines, and the web applications around them. I work in React, Next.js, TypeScript and Python, and like owning a project end to end.";

export const tagline: string = "Building web and AI products from Limassol";

export const projects: {
  title: string;
  description: string;
  stack: string;
  status?: string;
  link?: string;
  github?: string;
  writeup?: string;
  category: string;
  date: string;
  isPrivate: boolean;
}[] = [
  {
    title: "Klio",
    description:
      "WhatsApp assistant for estate agents in Cyprus, live at kliohq.com with a public demo. Answers buyers in their own language (Greek, English, Russian, Arabic) strictly from the agent's listings, qualifies budget, area and timeline as the conversation flows, hands price talk to a human, and books viewings the agent approves with one tap from their dashboard.",
    stack: "Next.js, Convex, Vercel AI SDK with Claude, WhatsApp Business Cloud API.",
    link: "https://kliohq.com",
    category: "AI / SaaS",
    date: "2025 – present",
    isPrivate: true,
  },
  {
    title: "dials",
    description:
      "Private real-time market-data and research platform for crypto derivatives. Records order books, trades, funding, open interest and options from eight exchanges, with point-in-time storage so backtests can't see the future, and tests hypotheses with pre-registered, held-out evaluation. Built with a multi-agent workflow: Claude Code builds and deploys behind approval gates, OpenAI Codex audits in a sandboxed worktree.",
    stack: "TypeScript, Node.js, Python, DuckDB, Polars, systemd, Tailscale.",
    category: "Data / AI Engineering",
    date: "2026 – present",
    isPrivate: true,
  },
  {
    title: "ProfitScan",
    description:
      "SaaS profitability-analysis tool that ingests financial files, allocates shared expenses across transactions using configurable rules, and reports net profit per product, customer and region.",
    stack: "Next.js, FastAPI, PostgreSQL on Neon, Cloudflare R2, Clerk.",
    status: "Live in production at profitscan.app.",
    link: "https://profitscan.app",
    category: "SaaS",
    date: "2025 – present",
    isPrivate: true,
  },
  {
    title: "Seafloor",
    description:
      "Interactive globe of EU shipping emissions covering 25,417 ships from 2018 to 2025. Each dot opens a ship's CO₂ history. Pick two years to see how emissions changed for the ships that reported in both.",
    stack: "Next.js, React Three Fiber, Three.js, WebGL, Python, Cloudflare Pages.",
    link: "https://seafloor.pages.dev",
    github: "https://github.com/marcoshaber99/seafloor",
    writeup: "/blog/seafloor",
    category: "Data Visualization",
    date: "2026",
    isPrivate: false,
  },
];

export const workExperience: {
  title: string;
  company: string;
  duration: string;
  description: string[];
}[] = [
  {
    title: "Independent Web Developer, LimassolWeb",
    company: "Limassol, Cyprus",
    duration: "2024 – present",
    description: [
      "Independent web development work for clients in Limassol on a project basis, alongside personal product work. Sites built with Next.js, Astro, TypeScript, and Tailwind, deployed on Vercel and Cloudflare.",
      "Currently working on a multilingual (English / Greek) restaurant site built on Next.js 15 with next-intl, tailored for the Cyprus market.",
    ],
  },
  {
    title: "Software Developer",
    company: "Panaline",
    duration: "2023 – 2024",
    description: [
      "Built an internal financial analysis tool in Python and Streamlit for expense tracking and allocation, used by the operations team.",
      "Automated data ingestion and expense allocation logic, reducing manual processing time on recurring reports.",
    ],
  },
];

export const photographs: {
  id: number;
  src: string;
  alt: string;
  width: number;
  height: number;
}[] = [
  {
    id: 1,
    src: "https://utfs.io/a/lllwu0d4dv/BT3tktP4ELr6y2IjIoRRaF3HgAWc2fXiTpxs4DI0qSkmbyCd",
    alt: "Salted Sensor",
    width: 4096,
    height: 2893,
  },
  {
    id: 2,
    src: "https://utfs.io/a/lllwu0d4dv/BT3tktP4ELr6JslxH1Fwbnr3E04UvoSBi8mAIZlYjXgqJuOC",
    alt: "Last Swim",
    width: 1700,
    height: 2100,
  },
  {
    id: 3,
    src: "https://utfs.io/a/lllwu0d4dv/BT3tktP4ELr6WyChxYjIdEYqQgn7uOiWbsfj05vKH9oz8T3Z",
    alt: "Constellations",
    width: 4096,
    height: 3140,
  },
  {
    id: 4,
    src: "https://utfs.io/a/lllwu0d4dv/BT3tktP4ELr6BW7IcS4ELr61CagSVyDQF2O0tzbWPveXkc4B",
    alt: "Frame Work",
    width: 6000,
    height: 4000,
  },
  {
    id: 5,
    src: "https://utfs.io/a/lllwu0d4dv/BT3tktP4ELr6YrOcoeh9XCbxlSzwuMkPR75TrZtq6QEG4pIv",
    alt: "Fragments",
    width: 1080,
    height: 738,
  },
  {
    id: 6,
    src: "https://utfs.io/a/lllwu0d4dv/BT3tktP4ELr6PW6p84DQgr1Uu62LfeS0IYWAX9BkOCzyGEnv",
    alt: "Route Handler",
    width: 4096,
    height: 2729,
  },
  {
    id: 7,
    src: "https://utfs.io/a/lllwu0d4dv/BT3tktP4ELr69hmI9gcvOoWstRPKm0fSEFk42d86iNCeTVcI",
    alt: "Protected Route",
    width: 4096,
    height: 2994,
  },
  {
    id: 8,
    src: "https://utfs.io/a/lllwu0d4dv/BT3tktP4ELr6TZ33pEZuslCnHKm8WQjEM5S6IYqoV9z0e3fO",
    alt: "Hot Reload",
    width: 900,
    height: 1600,
  },
];

export const skills: Record<string, string[]> = {
  Frontend: [
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind",
    "shadcn/ui",
    "TanStack Query",
    "React Three Fiber",
  ],
  Backend: [
    "Node.js",
    "Python",
    "FastAPI",
    "Convex",
    "PostgreSQL",
    "REST APIs",
    "WebSockets",
  ],
  "AI & Data": [
    "Anthropic API",
    "OpenAI API",
    "Vercel AI SDK",
    "RAG",
    "Vector search",
    "Agentic workflows",
    "pandas",
    "DuckDB",
    "Polars",
  ],
  Infrastructure: [
    "Vercel",
    "Cloudflare",
    "Neon",
    "Railway",
    "Docker",
    "systemd",
    "Tailscale",
    "Stripe",
    "Clerk",
  ],
  Tools: ["Git", "Linux", "pnpm", "uv", "OpenAI Codex", "Figma"],
};
