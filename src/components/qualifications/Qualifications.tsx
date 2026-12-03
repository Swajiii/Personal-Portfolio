import { qualificationCategories } from "@/data/qualifications";
import QualificationGroup from "./QualificationGroup";

export default function Qualifications() {
  return (
    <section id="qualifications" className="scroll-mt-14 bg-bg">
      <div className="mx-auto max-w-[1080px] px-4 py-14 md:py-18">
        <h2 className="mb-10 text-[clamp(32px,6vw,56px)] leading-[1.05] font-bold tracking-[-0.02em] text-balance">
          Qualifications
        </h2>
        <div className="flex flex-col gap-10">
          {qualificationCategories
            .filter((category) => category.items.length > 0)
            .map((category) => (
              <QualificationGroup key={category.name} {...category} />
            ))}
        </div>
      </div>
    </section>
  );
}
