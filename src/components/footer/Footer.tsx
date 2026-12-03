import { contact } from "@/data/contact";
import { profile } from "@/data/profile";

const linkClass = "text-amber underline decoration-2 underline-offset-[5px] hover:text-text";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-14 bg-bg">
      <div className="mx-auto max-w-[1080px] px-4 py-14 md:py-18">
        <h2 className="mb-6 text-[clamp(36px,7vw,72px)] leading-none font-bold tracking-[-0.03em] text-balance">
          {contact.heading}
        </h2>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 font-mono">
          <a
            href={`mailto:${contact.email}`}
            className="border-2 border-amber bg-amber px-5 py-3 text-sm font-semibold text-bg hover:border-text hover:bg-text"
          >
            Contact me
          </a>
          <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>
            {contact.email}
          </a>
          {contact.links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
              {link.label} ↗
            </a>
          ))}
        </div>
        <p className="mt-12 font-mono text-[13px] text-muted">
          © {contact.year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
