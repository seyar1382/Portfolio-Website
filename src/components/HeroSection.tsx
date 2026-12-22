import profile from "../assets/profile.png";
import backgroundImage from "../assets/Firefly.png";
import Button from "./Button";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function HeroSection() {
  useGSAP(() => {
    gsap.fromTo(
      ".stagger",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" },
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
    <section className="h-screen pt-10 overflow-hidden">
      <div className="text-primary mb-2.5 text-[14px]">Software Developer</div>
      <div className="flexBox flex-col gap-10 sm:flex-row">
        <div className="w-full flex flex-col gap-5 justify-center items-start">
          <h1 className="text-heading text-[clamp(1.5rem,5vw,5rem)] flex flex-col">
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
          <p className="text-text text-[clamp(.7rem,3vw,2rem)]">
            I create beautiful, functional websites that help businesses stand
            out in the digital landscape.
          </p>
          <Button text="See My Work" hidden={false} />
        </div>
        <div className="flexBox w-[80%]">
          <img
            src={backgroundImage}
            alt="abstract background image"
            className="absolute size-[clamp(20rem,35vw,100rem)] -z-1"
          />
          <img
            className="size-[clamp(20rem,30vw,100rem)] object-cover hover:-translate-x-2.5 transition-transform duration-600 rounded-full"
            src={profile}
            alt="My portrait."
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
