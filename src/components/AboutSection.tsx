import { FiBookOpen, FiCode, FiTrendingUp } from "react-icons/fi";

function AboutSection() {
  return (
    <section id="about" className="min-h-screen py-20">
      <div className="max-w-7xl mb-2.5">
        <p className="text-primary text-xs mb-5">GET TO KNOW ME</p>
        <h2 className="text-2xl text-heading">About Me</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-12 py-2.5 leading-relaxed">
        <div className="flex flex-col gap-2">
          <p>
            I'm a Software Engineering student passionate about building useful,
            intuitive and accessible web applications.
          </p>
          <p>
            I enjoy turning ideas into practical solutions, exploring new
            technologies and continuously developing my skills through hands-on
            projects.
          </p>
          <p>
            Currently, I'm focusing on frontend development with React and
            TypeScript while expanding my knowledge of backend technologies.
          </p>
        </div>

        <div className="flex gap-4 flex-col">
          <div className="p-2.5 rounded-xl info-card-hover">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-cyan-400/10 p-2 rounded-md">
                <FiBookOpen className="text-cyan-400" />
              </div>
              <h3 className="text-xl">Education</h3>
            </div>
            <p className="text-muted">BEng (Hons) Software Engineering</p>
            <p className="text-muted">Year 1</p>
          </div>

          <div className="p-2.5 rounded-lg info-card-hover">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-emerald-400/10 p-2 rounded-md">
                <FiCode className="text-emerald-400" />
              </div>
              <h3 className="text-xl">Development</h3>
            </div>
            <p className="text-muted">
              Interested in frontend and full-stack web development.
            </p>
          </div>

          <div className="p-2.5 rounded-lg info-card-hover">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-violet-400/10 p-2 rounded-md">
                <FiTrendingUp className="text-violet-400" />
              </div>
              <h3 className="text-xl">Mindset</h3>
            </div>
            <p className="text-muted">
              Continuous learning, problem-solving and building practical
              solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
