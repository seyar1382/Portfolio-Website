import profile from "../assets/profile.png";
import Button from "./Button";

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
      <div className="flexBox flex-col gap-10 sm:flex-row">
        <div className="w-full flex flex-col gap-5 justify-center items-start">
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
          <p className="text-text text-[clamp(.7rem,3vw,2rem)]">
            I create beautiful, functional websites that help businesses stand
            out in the digital landscape.
          </p>
          <Button text="See My Work" hidden={false} />
        </div>
        <div className="flexBox w-[80%]">
          <img
            className="size-[clamp(20rem,30vw,100rem)] object-cover"
            src={profile}
            alt="My portrait."
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
