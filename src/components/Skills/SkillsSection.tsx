import SectionTitle from "../SectionTitle";
import SkillsCard from "./SkillsCard";
import { skills } from "../../data/info";

function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-16 py-16">
      <SectionTitle eyebrow="MY TOOLKIT" title="Skills" />
      <p className="mb-8 max-w-2xl text-muted">
        The frontend technologies I use to build responsive, accessible web
        experiences.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {skills.map((skill) => (
          <SkillsCard key={skill.name} {...skill} />
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
