export type Project = {
  name: string;
  description: string;
  tags: string[];
  image?: string;
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    name: "Workout Planner",
    description:
      "Save workouts, manage exercises and log food, with secure sign-in and a REST API over 9 database tables.",
    tags: ["React", "Express", "Prisma", "TypeScript", "PostgreSQL"],
  },
  {
    name: "Daily Windows Notification System",
    description:
      "Sends desktop reminders through the day for activities you define, backed by a small Flask API.",
    tags: ["Python", "Flask", "Winotify"],
  },
  {
    name: "TCP Client-Server Chat",
    description: "A multithreaded server that lets up to three clients exchange messages at once.",
    tags: ["Python", "Sockets", "Threading"],
  },
];
