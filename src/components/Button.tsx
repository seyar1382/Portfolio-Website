import clsx from "clsx";
import { BsArrowDown, BsArrowRight } from "react-icons/bs";

interface ButtonProps {
  text: string;
  hidden: boolean;
  section: string;
}

function Button({ text, hidden, section }: ButtonProps) {
  const className = clsx(
    hidden
      ? "hidden md:flex md:items-center nav-entrance"
      : "md:px-[clamp(1rem,5vw,2rem)] fade-up flexBox md:py-3 md:mt-5 md:text-[20px]",
    "group focus-outline focus-visible:outline-offset-2 isolate before-btn bg-primary transition-colors gap-1 duration-300 overflow-hidden text-background font-medium relative rounded-md text-[14px] px-4 py-2",
  );
  return (
    <a href={`#${section}`} className={className}>
      <span className="relative z-10 transition-colors duration-300 group-hover:text-primary">
        {text}
      </span>
      {/* rotate the arrow 90 degrees on hover */}
      <span className="relative z-10 transition-all duration-300 group-hover:text-primary group-hover:rotate-90">
        {hidden ? <BsArrowRight /> : <BsArrowDown className="animate-bounce" />}
      </span>
    </a>
  );
}

export default Button;
