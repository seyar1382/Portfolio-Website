import {
  FiBookOpen,
  FiCode,
  FiTrendingUp,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";

import {
  SiCss,
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export const info = [
  {
    title: "Education",
    description: "BEng (Hons) Software Engineering (Year 1)",
    icon: FiBookOpen,
    color: {
      text: "text-cyan-400",
      background: "bg-cyan-400/10",
    },
  },
  {
    title: "Development",
    description: "Interested in frontend and full-stack web development.",
    icon: FiCode,
    color: {
      text: "text-emerald-400",
      background: "bg-emerald-400/10",
    },
  },
  {
    title: "Mindset",
    description:
      "Continuous learning, problem-solving and building practical solutions.",
    icon: FiTrendingUp,
    color: {
      text: "text-violet-400",
      background: "bg-violet-400/10",
    },
  },
];

export const skills = [
  { name: "HTML5", icon: SiHtml5, color: "#e34f26" },
  { name: "CSS3", icon: SiCss, color: "#1572b6" },
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
];

export const contactDetails = [
  {
    url: "https://github.com/seyar1382/",
    ariaLabel: "GitHub (opens in a new tab)",
    icon: FiGithub,
    label: "GitHub",
  },
  {
    url: "https://linkedin.com/in/mso2831/",
    ariaLabel: "LinkedIn (opens in a new tab)",
    icon: FiLinkedin,
    label: "LinkedIn",
  },
  {
    url: "mailto:mohammadseyaromari@gmail.com",
    ariaLabel: "Send me an email",
    icon: FiMail,
    label: "Email",
  },
];
