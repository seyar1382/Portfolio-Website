import ProjectCard from "./ProjectCard";
import SectionTitle from "../SectionTitle";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { projects } from "../../data/projects";
import type { Project } from "../../types";
import { useFadeUp } from "../../hooks/useFadeUp";

function ProjectsSection() {
  const container = useFadeUp();

  return (
    <section ref={container} id="projects" className="scroll-mt-16 py-16">
      <SectionTitle
        eyebrow="WHAT I'VE BUILT"
        title="My Projects"
        eyebrowClassName="fade-upwards"
        titleClassName="fade-upwards"
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project: Project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <div className="flexBox flex-col mt-10 gap-2">
        <p className="text-muted text-xs">Want to see more of my work?</p>
        <a
          href="https://github.com/seyar1382"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-2 focus-outline focus-visible:outline-offset-4 bg-primary px-5 py-2 rounded-lg transition-colors duration-300 hover:bg-primary-hover text-background flexBox gap-1"
        >
          <FiGithub className="inline-block" />
          Explore more on GitHub
          <FiArrowUpRight className="inline-block link-arrow-hover" />
        </a>
      </div>
    </section>
  );
}

export default ProjectsSection;
