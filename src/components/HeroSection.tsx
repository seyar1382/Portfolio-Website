import profile from "../assets/profile.png";
import backgroundImage from "../assets/Firefly.png";
import Button from "./Button";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function HeroSection() {
  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut", opacity: 1 },
    });

    tl.fromTo(
      ".stagger",
      { y: 50, opacity: 0 },
      {
        y: 0,
        stagger: 0.2,
        duration: 0.7,
        delay: 0.3,
      },
    )
      .fromTo(
        ".fade-up",
        { y: 50, opacity: 0 },
        {
          y: 0,
          stagger: 0.15,
          duration: 0.6,
        },
        "-=.4",
      )
      .fromTo(
        ".profile-image",
        { x: 60, opacity: 0 },
        {
          x: 0,
          duration: 0.8,
        },
        "-=.8",
      );
  });
  const words = [
    "Designes",
    "Ideas",
    "Concepts",
    "Code",
    "Designes",
    "Ideas",
    "Concepts",
    "Code",
  ];
  return (
    <section className="min-h-screen pt-10 lg:pt-15 overflow-hidden">
      <div className="text-primary mb-2.5 text-[14px]">Software Developer</div>
      <div className="flexBox flex-col gap-10 sm:flex-row">
        <div className="w-full flex flex-col gap-5 justify-center items-start">
          <h1 className="text-heading text-[clamp(1.5rem,5vw,4rem)] flex flex-col">
            <span className="stagger">
              Shaping{" "}
              <span className="text-primary slide">
                <span className="wrapper">
                  {words.map((word, index) => (
                    <span key={`${word}-${index}`}>{word}</span>
                  ))}
                </span>
              </span>
            </span>
            <span className="stagger">into Real Projects</span>
            <span className="stagger">that Deliver Results</span>
          </h1>
          <p className="text-text text-[clamp(.7rem,3vw,1.25rem)] w-85 md:w-full fade-up">
            Hi! I am Seyar, a passionate software developer who creates
            beautiful, functional websites that help businesses stand out in the
            digital landscape.
          </p>
          <Button text="See My Work" hidden={false} section="projects" />
        </div>
        <div className="flexBox w-[80%] group">
          {/* GSAP entrance animation */}
          <div className="fade-up absolute -z-1">
            {/* Continous floating animation */}
            <div className="float-animation">
              {/* hover animation */}
              <img
                src={backgroundImage}
                alt=""
                className="size-[clamp(20rem,32vw,100rem)] transition-transform duration-600 group-hover:scale-105 group-hover:rotate-2 float-animation"
              />
            </div>
          </div>
          <div className="profile-image">
            <img
              className="size-[clamp(20rem,30vw,100rem)] object-cover group-hover:-translate-x-2.5 transition-transform duration-600 rounded-full"
              src={profile}
              alt="My portrait."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
