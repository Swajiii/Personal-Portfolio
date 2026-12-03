import Tag from "@/components/ui/Tag";
import type { Experience } from "@/data/experience";

export default function ExperienceCard({ role, company, dates, highlights, tags }: Experience) {
  return (
    <article className="flex flex-col gap-4 border-2 border-line bg-surface p-6 hover:border-cyan">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <div>
          <p className="mb-2 font-mono text-xs tracking-[0.1em] text-amber uppercase">{company}</p>
          <h3 className="text-2xl leading-tight font-bold">{role}</h3>
        </div>
        <p className="font-mono text-sm font-semibold text-cyan-soft">{dates}</p>
      </div>
      <ul className="flex flex-col gap-2 text-muted">
        {highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3">
            <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 bg-cyan" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
      <ul className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </ul>
    </article>
  );
}
