import KimGameImage from "../assets/projects/kim_game.png";
import movieFinderImage from "../assets/projects/movie-finder.png";
import assemblyEndgameImage from "../assets/projects/assembly_endgame.png";

export const projects = [
  {
    id: 1,
    title: "Kim's Game",
    description:
      "A browser-based memory game where users are shown a set of items for a limited time and must recall them after they disappear.",
    image: KimGameImage,
    technologies: ["HTML", "CSS", "JavaScript", "Git", "GitHub"],
    liveDemoLink: "https://kimgame.com/",
    githubLink: "https://github.com/seyar1382/Kim-s-Game",
  },
  {
    id: 2,
    title: "MoTV - Movie & TV Show Finder",
    description:
      "MoTV is a cross-platform application built as part of a university group project developed collaboratively with three classmates.",
    image: movieFinderImage,
    technologies: [
      "C#",
      ".NET MAUI",
      "TMDB API",
      "MSTest",
      "GitHub Actions",
      "Git",
    ],
    githubLink: "https://github.com/seyar1382/movie-finder",
  },
  {
    id: 3,
    title: "Assembly Endgame",
    description:
      "Assembly Endgame is a programming-themed Hangman-style word guessing game built with JavaScript and React.",
    image: assemblyEndgameImage,
    technologies: ["JavaScript", "React", "Tailwind CSS", "HTML"],
    githubLink: "https://github.com/seyar1382/assembly-endgame",
  },
];
