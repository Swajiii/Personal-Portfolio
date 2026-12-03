import { profile } from "@/data/profile";
import HeroPhoto from "./HeroPhoto";
import TypedName from "./TypedName";

export default function Hero() {
  return (
    <header id="top" className="bg-bg">
      <div className="mx-auto grid max-w-[1080px] items-center gap-8 px-4 py-14 md:grid-cols-[auto_1fr] md:gap-12 md:py-22">
        <HeroPhoto src={profile.photo} initials={profile.initials} alt={`Photo of ${profile.name}`} />
        <div>
          <p className="mb-1.5 font-mono text-[15px] text-muted">Hi, I&apos;m</p>
          <h1 className="mb-3 text-[clamp(44px,9vw,96px)] leading-[0.98] font-bold tracking-[-0.035em] text-balance">
            <TypedName text={profile.name} />
          </h1>
          <p className="mb-5 font-mono text-[clamp(16px,2.4vw,22px)] font-semibold text-cyan">{profile.title}</p>
          <p className="mb-7 max-w-[52ch] text-lg text-muted">{profile.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="border-2 border-cyan bg-cyan px-5 py-3 font-mono text-sm font-semibold text-bg hover:border-cyan-soft hover:bg-cyan-soft"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="border-2 border-text px-5 py-3 font-mono text-sm font-semibold text-text hover:bg-text hover:text-bg"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
