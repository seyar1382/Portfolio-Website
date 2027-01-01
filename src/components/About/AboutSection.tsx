import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InfoCard from "./InfoCard";
import SectionTitle from "../SectionTitle";
import { info } from "../../data/info";
import type { Info } from "../../types";

gsap.registerPlugin(ScrollTrigger);

function AboutSection() {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top 90%",
        once: true,
      },
    });

    tl.from(".about-heading", {
      y: 25,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.3,
    })
      .from(
        ".about-intro",
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
        },
        "-=0.3",
      )
      .from(
        ".about-card",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.3,
          ease: "power2.out",
        },
        "-=0.3",
      );
  }, []);
  return (
    <section id="about" className="py-16 scroll-mt-16">
      <SectionTitle
        eyebrow="GET TO KNOW ME"
        title="About Me"
        eyebrowClassName="about-heading"
        titleClassName="about-heading"
      />

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-12 leading-relaxed">
        <div className="flex flex-col gap-2 text-size about-intro">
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
