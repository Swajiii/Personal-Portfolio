import type { Qualification } from "@/data/qualifications";

export default function QualificationCard({ type, title, place, dates }: Qualification) {
  return (
    <article className="flex h-full flex-col gap-1 border-2 border-line bg-surface p-6 hover:border-cyan">
      <p className="mb-3.5 font-mono text-xs tracking-[0.1em] text-amber uppercase">{type}</p>
      <h4 className="text-2xl leading-tight font-bold">{title}</h4>
      <p className="text-muted">{place}</p>
      <p className="mt-3.5 font-mono text-sm font-semibold text-cyan-soft">{dates}</p>
    </article>
  );
}
