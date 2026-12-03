import { skills } from "@/data/skills";

export default function SkillsStrip() {
  return (
    <section aria-label="Technologies" className="bg-cyan text-bg">
      <ul className="mx-auto flex max-w-[1080px] flex-wrap gap-x-7 gap-y-1.5 px-4 py-4 font-mono text-sm font-semibold">
        {skills.map((skill) => (
          <li key={skill} className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2 bg-bg" />
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
