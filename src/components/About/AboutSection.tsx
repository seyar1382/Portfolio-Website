import InfoCard from "./InfoCard";
import SectionTitle from "../SectionTitle";
import { info } from "../../data/info";
import type { Info } from "../../types";
import { useFadeUp } from "../../hooks/useFadeUp";

function AboutSection() {
  const container = useFadeUp();
  return (
    <section ref={container} id="about" className="py-16 scroll-mt-16">
      <SectionTitle
        eyebrow="GET TO KNOW ME"
        title="About Me"
        eyebrowClassName="fade-upwards"
        titleClassName="fade-upwards"
      />

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-12 leading-relaxed">
        <div className="flex flex-col gap-2 text-size fade-upwards">
          <p>
            I'm a Software Engineering student. I enjoy turning ideas into
            practical solutions, exploring new technologies and continuously
            developing my skills through hands-on projects.
          </p>
          <p>
            Currently, I'm focusing on frontend development with React and
            TypeScript while expanding my knowledge of backend technologies.
          </p>
          <p>
            Looking ahead, I'm keen to strengthen my backend development skills
            and broaden my experience across the software development lifecycle,
            with the goal of becoming a well-rounded full-stack software
            engineer
          </p>
        </div>

        <div className="flex gap-4 flex-col">
          {info.map((item: Info) => (
            <InfoCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
