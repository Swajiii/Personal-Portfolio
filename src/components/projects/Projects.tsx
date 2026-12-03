import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-14 bg-bg">
      <div className="mx-auto max-w-[1080px] px-4 py-14 md:py-18">
        <h2 className="mb-10 text-[clamp(32px,6vw,56px)] leading-[1.05] font-bold tracking-[-0.02em] text-balance">
          Projects
        </h2>
        <ul className="grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.name}>
              <ProjectCard {...project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
