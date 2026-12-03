import type { QualificationCategory } from "@/data/qualifications";
import QualificationCard from "./QualificationCard";

export default function QualificationGroup({ name, items }: QualificationCategory) {
  return (
    <div>
      <h3 className="mb-5 border-b-2 border-line pb-2 font-mono text-sm font-semibold tracking-[0.12em] text-cyan-soft uppercase">
        {name}
      </h3>
      <ul className="grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <li key={`${item.title}-${item.place}`}>
            <QualificationCard {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
}
