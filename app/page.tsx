import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import { Education } from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <Projects />
      <Experience />
      <Education />
      <Certificates />
      <Contact />
    </>
  );
}
