import profile from "../assets/profile.png";
import { BsArrowDown } from "react-icons/bs";

function HeroSection() {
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
    <section id="home" className="h-screen pt-10 overflow-hidden">
      <div className="text-primary mb-2.5 text-[14px]">Software Developer</div>
      <div className="flexBox flex-col h-full gap-10 sm:flex-row">
        <div className="h-full w-full flex flex-col gap-5 justify-center items-start">
          <h1 className="text-heading text-[clamp(1.5rem,5vw,5rem)] flex flex-col">
            <span>
              Shaping{" "}
              <span className="text-primary slide">
                <span className="wrapper">
                  {words.map((word, index) => (
                    <span key={`${word}-${index}`}>{word}</span>
                  ))}
                </span>
              </span>
            </span>{" "}
            <span>into Real Projects</span>
            <span>that Deliver Results</span>
          </h1>
          <p className="text-text text-sm">
            I create beautiful, functional websites that help businesses stand
            out in the digital landscape.
          </p>
          <a
            href="#projects"
            className="group isolate before:absolute before:h-full before:w-0 before:bg-surface before:inset-0 hover:before:w-full before:transition-width before:duration-300 bg-primary flexBox transition-colors gap-1 duration-300 overflow-hidden text-background relative rounded-md text-[14px] px-4 py-2"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-primary">
              See My Work
            </span>
            {/* rotate the arrow 360 degrees on hover */}
            <span className="relative z-10 transition-all duration-300 group-hover:text-primary group-hover:rotate-360">
              <BsArrowDown />
            </span>
          </a>
        </div>
        <div className="flex">
          <img className="w-70" src={profile} alt="My portrait." />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
