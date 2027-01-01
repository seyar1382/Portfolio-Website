import type { IconType } from "react-icons";

export interface Info {
  title: string;
  description: string;
  icon: IconType;
  color: {
    text: string;
    background: string;
  };
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveDemoLink?: string;
  githubLink: string;
}

export interface SkillsCardProps {
  name: string;
  icon: IconType;
  color: string;
}

export interface ContactDetailsProps {
  url: string;
  ariaLabel: string;
  icon: IconType;
  label: string;
}
