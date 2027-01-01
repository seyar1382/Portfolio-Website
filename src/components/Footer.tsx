import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="page-padding max-w-7xl py-10 md:py-12">
        <div className="flex flex-col gap-8 sm:flex-row justify-between">
          <div>
            <span className="inline-block text-[clamp(1rem,4vw,2rem)] text-heading motion-reduce:transition-none">
              MS <span className="text-primary">|</span> Omari
            </span>
            <p className="mt-3 max-w-sm text-muted">
              Building thoughtful, accessible web experiences.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-base font-semibold">Connect</h2>
            <div className="flex gap-3">
              <a
                href="https://github.com/seyar1382/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (opens in a new tab)"
                className="focus-outline rounded-lg border border-border p-2 text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <FiGithub aria-hidden="true" size={20} />
              </a>
              <a
                href="https://linkedin.com/in/mso2831/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                className="focus-outline rounded-lg border border-border p-2 text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <FiLinkedin aria-hidden="true" size={20} />
              </a>
              <a
                href="mailto:mohammadseyaromari@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                className="focus-outline rounded-lg border border-border p-2 text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <FiMail aria-hidden="true" size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[clamp(.7rem,2vw,1rem)]">
            &copy; {new Date().getFullYear()} Mohammad Seyar Omari. All rights
            reserved.
          </p>
          <a
            href="#home"
            className="group focus-outline inline-flex w-fit items-center gap-1 rounded text-heading transition-colors hover:text-primary"
          >
            Back to top
            <FiArrowUp
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
