import profile from "../assets/profile.png";

function HeroSection() {
  return (
    <section id="home" className="h-screen pt-10">
      <div className="flex"></div>
      <div className="flexBox flex-col gap-10 sm:flex-row">
        <div className="flex w-full">
          <h1 className="text-heading text-[clamp(1.5rem,5vw,5rem)]">
            Shaping Ideas <br /> into Real Projects. <br /> that Deliver Results
          </h1>
        </div>
        <div className="flex">
          <img className="w-70" src={profile} alt="My portrait." />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
