import { interests } from "@/data/about";

export default function Interests() {
  return (
    <div className="min-w-0 bg-text text-bg">
      <div className="px-4 py-14 md:max-w-[540px] md:py-18 md:pl-10">
        <p className="font-mono text-[13px] tracking-[0.12em] text-cyan-dark uppercase">Outside of code</p>
        <h2 className="mt-2 mb-6 text-[clamp(32px,6vw,56px)] leading-[1.05] font-bold tracking-[-0.02em] text-balance">
          Interests
        </h2>
        <ul className="border-b-2 border-bg">
          {interests.map((interest) => (
            <li key={interest.name} className="flex items-baseline gap-3.5 border-t-2 border-bg py-3.5">
              <span aria-hidden="true" className="size-3 shrink-0 bg-amber" />
              <span className="text-[19px] font-bold md:text-[22px]">{interest.name}</span>
              <span className="ml-auto text-right font-mono text-[13px]">{interest.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
