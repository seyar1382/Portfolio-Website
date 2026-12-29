export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveDemoLink?: string;
  githubLink: string;
}
export interface Info {
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: {
    text: string;
    background: string;
  };
}
