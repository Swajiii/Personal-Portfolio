import AboutMe from "./AboutMe";
import Interests from "./Interests";

export default function About() {
  return (
    <section id="about" className="grid scroll-mt-14 border-y-2 border-line md:grid-cols-2">
      <AboutMe />
      <Interests />
    </section>
  );
}
