import { experiences } from "@/data/experience";
import ExperienceCard from "./ExperienceCard";

export default function WorkExperience() {
  return (
    <section id="experience" className="scroll-mt-14 bg-bg">
      <div className="mx-auto max-w-[1080px] px-4 py-14 md:py-18">
        <h2 className="mb-10 text-[clamp(32px,6vw,56px)] leading-[1.05] font-bold tracking-[-0.02em] text-balance">
          Work Experience
        </h2>
        <ul className="flex flex-col gap-5">
          {experiences.map((experience) => (
            <li key={experience.company}>
              <ExperienceCard {...experience} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
