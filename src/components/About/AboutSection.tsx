import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InfoCard from "./InfoCard";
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
    <section id="about" className="min-h-screen py-16 scroll-mt-16">
      <div className="max-w-7xl mb-2.5 ">
        <p className="text-primary text-xs mb-5 about-heading">
          GET TO KNOW ME
        </p>
        <h2 className="section-heading-size about-heading">About Me</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-12 py-2.5 leading-relaxed">
        <div className="flex flex-col gap-2 text-size lg:max-w-[90%] about-intro">
          <p>
            I'm a Software Engineering student passionate about building useful,
            intuitive and accessible web applications.
          </p>
          <p>
            I enjoy turning ideas into practical solutions, exploring new
            technologies and continuously developing my skills through hands-on
            projects.
          </p>
          <p>
            Currently, I'm focusing on frontend development with React and
            TypeScript while expanding my knowledge of backend technologies.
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
