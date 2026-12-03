import Hero from "@/components/hero/Hero";
import Navbar from "@/components/navbar/Navbar";
import SkillsStrip from "@/components/skills/SkillsStrip";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SkillsStrip />
      </main>
    </>
  );
}
