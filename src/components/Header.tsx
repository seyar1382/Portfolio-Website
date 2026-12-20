// import reactLogo from "../assets/react.svg";
import { useState } from "react";
import { FiX, FiMenu } from "react-icons/fi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navTexts = ["Home", "About", "Projects", "Services"];
  const navbarElements = navTexts.map((text) => (
    <li key={text}>
      <a className="relative underlineNav" href={`#${text.toLowerCase()}`}>
        {text}
      </a>
      <span className="hover-navLink"></span>
    </li>
  ));
  return (
    <header className="flex bg-surface fixed justify-between items-center px-5 md:px-10 lg:px-15 h-20 w-full py-[clamp(1rem,5vw,5rem)]">
      {/* left: logo, right: nav */}
      {/* <img className="w-10" src={reactLogo} alt="react logo" /> */}
      {/* <p className="text-cyan-400 font-bold text-[16px] md:text-2xl lg:text-3xl">
        MS | OMARI
      </p> */}
      <a href="#home" className="text-[clamp(1rem,4vw,2.5rem)]">
        MS{" "}
        <span className="text-primary text-[clamp(.5rem,3.5vw,2rem)]">|</span>{" "}
        Omari
      </a>
      <nav className="hidden md:flex">
        <ul className="flex gap-5 lg:gap-10">{navbarElements}</ul>
      </nav>
      <a
        className="bg-primary-hover hidden md:block rounded-md text-[14px] px-4 py-2"
        href="#contact"
      >
        Contact
      </a>

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="relative text-2xl z-50 cursor-pointer md:hidden"
      >
        {isOpen ? <FiX className="z-50" /> : <FiMenu />}
      </button>

      {/* nav links for mobile*/}
      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 transition-opacity duration-300 ease-in-out motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          inert={!isOpen}
          className={`absolute right-0 top-0 h-full w-4/5
          max-w-sm bg-surface backdrop-blur-2xl p-6
          ${isOpen ? "translate-x-0" : "translate-x-full"}
          transition-transform duration-300 ease-out motion-reduce:transition-none`}
        >
          <ul className="flex flex-col gap-5 mt-10">
            {["Home", "About", "Projects", "Services", "Contact"].map(
              (text) => (
                <li
                  className="rounded-sm bg-surface-elevated w-full p-2"
                  key={text}
                >
                  <a
                    className="relative underlineNav"
                    onClick={() => setIsOpen(false)}
                    href={`#${text.toLowerCase()}`}
                  >
                    {text}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
