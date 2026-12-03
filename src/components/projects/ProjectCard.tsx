import Tag from "@/components/ui/Tag";
import type { Project } from "@/data/projects";
import ProjectImage from "./ProjectImage";

export default function ProjectCard({ name, description, tags, image, github, live }: Project) {
  const links = [
    { label: "GitHub", href: github },
    { label: "Live", href: live },
  ].filter((link) => link.href);

  return (
    <article className="flex h-full flex-col border-2 border-line bg-surface hover:border-cyan">
      <ProjectImage src={image} name={name} />
      <div className="flex flex-1 flex-col gap-3 p-5.5">
        <h3 className="text-2xl leading-tight font-bold">{name}</h3>
        <p className="text-muted">{description}</p>
        <ul className="mt-auto flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </ul>
        {links.length > 0 && (
          <div className="flex gap-5 font-mono text-sm font-semibold">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="border-b-2 border-transparent text-amber hover:border-amber"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
