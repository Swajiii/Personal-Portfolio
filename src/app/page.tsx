import WorkExperience from "@/components/experience/WorkExperience";
import Hero from "@/components/hero/Hero";
import Navbar from "@/components/navbar/Navbar";
import Projects from "@/components/projects/Projects";
import Qualifications from "@/components/qualifications/Qualifications";
import SkillsStrip from "@/components/skills/SkillsStrip";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SkillsStrip />
        <Qualifications />
        <WorkExperience />
        <Projects />
      </main>
    </>
  );
}
