import reactLogo from "../assets/react.svg";

export default function Header() {
  const texts = ["Home", "About", "Projects", "Services", "Contact"];
  const navbarElements = texts.map((text) => (
    <li key={text}>
      <a href={`#${text.toLowerCase()}`}>{text}</a>
    </li>
  ));
  return (
    <header className="flex justify-between items-center px-5 h-20 w-screen bg-slate-900">
      {/* left: logo, right: nav */}
      <img className="w-10" src={reactLogo} alt="react logo" />
      <nav>
        <ul className="flex gap-2.5">{navbarElements}</ul>
      </nav>
    </header>
  );
}
