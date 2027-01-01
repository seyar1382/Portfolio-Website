import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import type { Project } from "../../types";

function ProjectCard({ project }: { project: Project }) {
  const projectTechs = project.technologies.map((tech, index) => (
    <span
      key={index}
      className="inline-block bg-primary/20 text-primary text-xs font-semibold px-2.5 py-1 rounded-full mb-2"
    >
      {tech}
    </span>
  ));
  return (
    <div className="flex fade-upwards justify-between flex-col gap-3 p-4 rounded-2xl shadow-md bg-surface transition-colors duration-300 hover:bg-surface-elevated project-card">
      <div>
        <div className="overflow-hidden rounded-2xl w-full h-50 md:h-62.5 lg:h-50 xl:h-62.5">
          <img
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            src={project.image}
            alt="Project"
          />
        </div>
        <div className="mt-5">
          <h3 className="mb-2">{project.title}</h3>
          <p className="text-muted">{project.description}</p>
          <div className="flex flex-wrap mt-2 gap-2">{projectTechs}</div>
        </div>
      </div>
      <div className="flex gap-4 mt-3">
        {project.liveDemoLink && (
          <a
            href={project.liveDemoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flexBox gap-1 text-muted hover:text-text transition-colors duration-300 focus-outline"
          >
            Live Demo
            <FiArrowUpRight className="inline-block mr-1 link-arrow-hover" />
          </a>
        )}
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group flexBox gap-1 text-primary hover:text-primary-hover transition-colors duration-300 focus-outline"
        >
          <FiGithub className="inline-block" />
          Repository
          <FiArrowUpRight className="inline-block link-arrow-hover" />
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;
