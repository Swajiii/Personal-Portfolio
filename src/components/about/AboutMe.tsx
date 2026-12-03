import { about } from "@/data/about";

export default function AboutMe() {
  return (
    <div className="min-w-0 bg-bg">
      <div className="px-4 py-14 md:ml-auto md:max-w-[540px] md:py-18 md:pr-10">
        <p className="font-mono text-[13px] tracking-[0.12em] text-cyan-soft uppercase">About me</p>
        <h2 className="mt-2 mb-6 text-[clamp(32px,6vw,56px)] leading-[1.05] font-bold tracking-[-0.02em] text-balance">
          {about.heading}
        </h2>
        <div className="flex flex-col gap-4 text-muted">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
