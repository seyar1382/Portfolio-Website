import { useState } from "react";
import { FiX, FiMenu } from "react-icons/fi";
import Button from "./Button";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useGSAP(() => {
    gsap.fromTo(
      ".nav-entrance",
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 0.5 },
    );
  });

  const navTexts = ["Home", "About", "Projects", "Services"];
  const navbarElements = navTexts.map((text) => (
    <li key={text}>
      <a
        className="relative underlineNav nav-entrance focus-outline"
        href={`#${text.toLowerCase()}`}
      >
        {text}
      </a>
      <span className="hover-navLink"></span>
    </li>
  ));
  return (
    <header className="bg-background flex fixed z-20 justify-between items-center page-padding h-20 w-full py-[clamp(1rem,5vw,3rem)]">
      <div className="nav-entrance">
        <a
          href="#home"
          className="text-[clamp(1rem,4vw,2rem)] inline-block text-heading hover:scale-105 transition-transform duration-300 ease-in-out motion-reduce:transition-none focus-outline"
        >
          MS{" "}
          <span className="text-primary text-[clamp(.5rem,3.5vw,1.8rem)]">
            |
          </span>{" "}
          Omari
        </a>
      </div>
      <nav className="hidden md:flex">
        <ul className="flex gap-[clamp(.8rem,5vw,5rem)]">{navbarElements}</ul>
      </nav>
      <Button text="Contact" hidden={true} section="contact" />

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="relative text-2xl z-50 cursor-pointer md:hidden focus-outline"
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
                    className="relative underlineNav focus-outline"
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
