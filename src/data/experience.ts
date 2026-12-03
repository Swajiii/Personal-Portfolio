export type Experience = {
  role: string;
  company: string;
  dates: string;
  highlights: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: "Software Engineering Intern",
    company: "Maple Minaret",
    dates: "Feb 2024 – Present",
    highlights: [
      "Built a market analytics platform covering pricing for 100+ in-game items, with interactive charts for price history and trends.",
      "Designed backend workflows with Supabase and PostgreSQL, integrating the Guild Wars 2 Efficiency API for item and market data.",
      "Developed and deployed a production web app, building responsive components and user-facing features with the team.",
    ],
    tags: ["Shiny Python", "JavaScript", "Next.js", "Tailwind CSS", "Supabase", "PostgreSQL"],
  },
  {
    role: "Software Developer",
    company: "Hikmah Hacks",
    dates: "Jul 2024 – Present",
    highlights: [
      "Worked in a 7-person team to build and deploy a hackathon website with registration and event information for about 50 participants.",
      "Turned Figma wireframes into reusable, responsive Next.js components with animated UI states.",
      "Centralized participant registration data in Supabase to support event tracking and analysis for a free youth hackathon.",
    ],
    tags: ["Next.js", "Tailwind CSS", "Figma", "Supabase"],
  },
];
