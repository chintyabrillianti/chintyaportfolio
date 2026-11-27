import About, { Education, TechnicalStack } from "../components/About";
import Certificates from "../components/Certificates";
import Experience from "../components/Experience";

export default function AboutPage() {
  return (
    <>
      <About />
      <Education />
      <Experience />
      <Certificates />
      <TechnicalStack />
    </>
  );
}
