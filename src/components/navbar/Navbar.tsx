import { navLinks } from "@/data/navigation";
import { profile } from "@/data/profile";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-20 border-b-2 border-line bg-bg">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3.5">
        <a href="#top" className="text-xl font-bold">
          {profile.name}
          <span className="text-cyan">.</span>
        </a>
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-sm">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="border-b-2 border-transparent pb-0.5 text-muted hover:border-amber hover:text-text">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
