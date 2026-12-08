
const IonIcon = 'ion-icon' as any;
import GithubHeatmap from "../components/GithubHeatmap";
import { Techstacks, Projects, experiencesData, Certifications } from "../data/portfolio.ts";
import { useState } from "react";

export default function Homepage() {

  const [selectedExpId, setSelectedExpId] = useState<string | number | null>(
    experiencesData[0]?.id ?? null
  );
  const topThreeExperiences = experiencesData.slice(0, 3);

  return (
    <div className="flex flex-col gap-20">
      <section id="home" className="flex flex-col justify-center min-h-[70vh] animate-page-in">
        <div className="flex flex-col items-center w-full">
          <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch gap-6 w-full max-w-6xl">
            
            <img
              src="/profile.png"
              alt="Profile"
              className="w-full max-w-xs h-80 md:w-72 md:h-96 object-cover rounded-2xl shrink-0"
            />

            <div className="flex flex-col justify-between p-4 md:p-5 flex-1">
              <div className="font-display font-extrabold text-slate-900 mb-2 tracking-tight">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pb-4">
                  <div className="flex flex-row justify-center items-center gap-1">
                    <h1 className="text-2xl dark:text-white">Jether Masidong</h1>
                    <img src="verified.png" alt="Verified" className="w-4 h-4 mt-1" />
                  </div>
                  <span className="text-blue-600 text-xl sm:text-2xl dark:text-blue-300">
                    Full-Stack Developer
                  </span>
                </div>

                <div className="py-2 max-w-xl flex flex-col items-start text-left">
                  <p className="text-slate-600 text-sm font-extralight tracking-wide dark:text-white">
                    I am a Full-Stack Developer experienced in engineering robust web applications, scalable backend APIs,
                    and decentralized systems. I build data-driven platforms and AI-integrated tools using React, Vue, Node.js,
                    and PostgreSQL to solve real-world operational challenges.
                  </p>
                  <p className="text-slate-600 text-sm font-extralight tracking-wide mt-3 dark:text-white">
                    At present, I am learning more about emerging technologies
                    such as blockchain (Web3) and artificial intelligence (AI). I am particularly
                    interested in these fields because I want to expand my technical skills and explore
                    innovative solutions for real-world problems.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-2.5 w-full mt-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-200/80 bg-gray-50/70 text-gray-700 dark:border-slate-800 dark:bg-white/3 dark:text-slate-300">
                  <IonIcon name="pin-outline" className="text-sm text-slate-400 dark:text-gray-300 shrink-0" />
                  <span className="font-mono text-[11px] tracking-tight truncate">
                    Baguio City, Philippines
                  </span>
                </div>

                <a
                  href="tel:09622635703"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200/80 text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-600/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-200 dark:hover:border-blue-300/50 dark:hover:text-blue-300"
                >
                  <IonIcon name="call-outline" className="text-sm text-blue-600 dark:text-blue-300 shrink-0" />
                  <span className="font-mono text-[11px] font-medium">09622635703</span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">&#8599;</span>
                </a>

                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/jethermasidong/"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200/80 text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-600/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-200 dark:hover:border-blue-300/50 dark:hover:text-blue-300"
                >
                  <IonIcon name="logo-linkedin" className="text-sm text-blue-600 dark:text-blue-300 shrink-0" />
                  <span className="font-mono text-[11px] font-medium">LinkedIn</span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">&#8599;</span>
                </a>

                <a
                  href="mailto:jethermasidong05@gmail.com"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200/80 text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-600/50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-200 dark:hover:border-blue-300/50 dark:hover:text-blue-300"
                >
                  <IonIcon name="mail-outline" className="text-sm text-blue-600 dark:text-blue-300 shrink-0" />
                  <span className="font-mono text-[11px] font-medium">jethermasidong05@gmail.com</span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">&#8599;</span>
                </a>

                <a
                  href="/resume.pdf"
                  download="Jether Masidong - Resume.pdf"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-900 bg-slate-900 text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-slate-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-slate-200"
                >
                  <IonIcon name="document-text-outline" className="text-sm shrink-0" />
                  <span className="font-mono text-[11px] font-medium">Download CV</span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">&#8599;</span>
                </a>
              </div>
            </div>

            <div className="relative flex flex-col justify-between p-4 w-full max-w-xs md:w-72 md:h-96 shrink-0">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-linear-to-b from-transparent via-slate-300 to-transparent dark:via-slate-700" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-linear-to-b from-transparent via-slate-300 to-transparent dark:via-slate-700" />

              <div className="flex flex-col justify-center py-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-0.5 dark:text-blue-300">Education</span>
                <h4 className="text-xs font-bold text-slate-900 leading-tight dark:text-white">Bachelor of Science in Information Technology</h4>
                <p className="text-[11px] text-slate-600 mt-0.5 dark:text-slate-300">University of the Cordilleras</p>
              </div>

              <div className="h-px w-full bg-linear-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />

              <div className="flex flex-col justify-center py-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-0.5 dark:text-blue-300">Recent Training</span>
                <h4 className="text-xs font-bold text-slate-900 leading-tight dark:text-white">Data Analytics Level III</h4>
                <p className="text-[11px] text-slate-600 mt-0.5 dark:text-slate-300">Blue Phenix Skills Training Center</p>
              </div>

              <div className="h-px w-full bg-linear-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />

              <div className="flex flex-col justify-center py-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-0.5 dark:text-blue-300">Recent Certification</span>
                <h4 className="text-xs font-bold text-slate-900 leading-tight dark:text-white">NCIII Web Development</h4>
                <p className="text-[11px] text-slate-600 mt-0.5 dark:text-slate-300">TESDA Certification</p>
              </div>

              <div className="h-px w-full bg-linear-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />

              <div className="flex flex-col justify-center py-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-0.5 dark:text-blue-300">Current Focus</span>
                <h4 className="text-xs font-bold text-slate-900 leading-tight dark:text-white">Full Stack and AI Systems</h4>
                <p className="text-[11px] text-slate-600 mt-0.5 dark:text-slate-300">Building scalable web apps & AI integrations</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section id="skills-experience" className="min-h-[60vh] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white border-b border-gray-300 w-fit mb-5">
              Expertise & Background<span className="text-blue-600 dark:text-blue-300">.</span>
            </h2>
            <div className="p-4 rounded-md grow">
              {Techstacks.map((stack, index) => (
                <div key={index} className={index !== Techstacks.length - 1 ? "mb-4" : ""}>
                  <h3 className="text-sm font-display font-bold mb-2 text-slate-800 dark:text-white">
                    {stack.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {stack.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex} 
                        className="px-3 py-1 bg-white text-xs font-medium rounded-md text-slate-600 border border-slate-200 flex flex-row gap-1 items-center justify-center dark:bg-black dark:text-white"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                  {index !== Techstacks.length - 1 && (
                    <hr className="my-3 border-t border-gray-300/60" />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col lg:mt-14">
            <div className="relative w-full p-5 grow flex flex-col justify-between gap-5 perspective-[1100px]">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-linear-to-b from-transparent via-slate-300 to-transparent dark:via-slate-700" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-px bg-linear-to-b from-transparent via-slate-300 to-transparent dark:via-slate-700" />

              {topThreeExperiences.map((exp, index) => {
                const isLeft = index % 2 === 0;
                const isSelected = selectedExpId === exp.id;

                return (
                  <div
                    key={exp.id}
                    className={`flex w-full ${isLeft ? 'justify-start' : 'justify-end'}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedExpId(exp.id)}
                      className={`group relative w-[82%] sm:w-[72%] text-left rounded-xl p-4 border transition-all duration-300 transform-3d ${
                        isLeft
                          ? 'bg-white dark:bg-black border-slate-200 dark:border-gray-700 shadow-[6px_8px_0px_rgba(15,23,42,0.08)] dark:shadow-white/15 hover:-translate-y-1 hover:rotate-y-[4deg] hover:rotate-x-2'
                          : 'bg-white dark:bg-black border-slate-200 dark:border-gray-700 shadow-[-6px_8px_0px_rgba(15,23,42,0.08)] dark:shadow-white/15 hover:-translate-y-1 hover:rotate-y-[-4deg] hover:rotate-x-2'
                      } ${
                        isSelected
                          ? 'ring-1 ring-white dark:ring-gray-300 -translate-y-0.5'
                          : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold tracking-widest text-slate-400 dark:text-slate-500">
                            0{index + 1}
                          </span>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-300">
                            {exp.date}
                          </span>
                        </div>

                        {exp.current && (
                          <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-emerald-600 dark:text-emerald-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                        {exp.role}
                      </h3>

                      <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed font-normal">
                        {exp.description}
                      </p>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="min-h-[60vh] pt-10">
        <div className="flex flex-row items-center justify-between mb-4">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white border-b border-gray-300 mb-5">
            Featured Projects<span className="text-blue-600 dark:text-blue-300">.</span>
          </h2>
          <a href="/projects" className="text-sm text-blue-600 dark:text-blue-300 px-3 hover:text-blue-300 transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1">
            All Projects
            <span className="text-[18px] text-blue-400 dark:text-blue-600">&#8599;</span>
          </a>
        </div>
        
        <div className="relative w-full overflow-hidden py-4 space-y-6">
          <div className="absolute top-0 bottom-0 left-0 w-16 md:w-24 bg-linear-to-r from-white dark:from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 md:w-24 bg-linear-to-l from-white dark:from-black to-transparent z-10 pointer-events-none" />
          <div className="flex w-max animate-scroll-left hover:[animation-play-state:paused] gap-6">
            {[...Projects, ...Projects].map((project, index) => (
              <div 
                key={`row1-${project.id}-${index}`} 
                className="w-75 md:w-87.5 shrink-0 bg-gray-100 rounded-2xl border border-slate-200 dark:bg-black shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className="relative h-48 w-full bg-gray-100 overflow-hidden p-4">
                  <img 
                    src={project.image} 
                    alt={`Screenshot of ${project.title}`} 
                    className="w-full h-full rounded-lg object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col grow">
                  <h3 className="text-xl font-display font-bold mb-2">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-600 font-extralight text-sm mb-4 grow dark:text-white/50 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-row items-center justify-between mb-3">
                    <div className="flex flex-row items-center text-xs gap-1 border text-black border-black/20 rounded-md px-2 py-1 w-fit dark:text-white dark:border-white">
                      <IonIcon name="calendar-outline"></IonIcon>
                      <p>{project.date}</p>
                    </div>
                    <a 
                      href={project.link} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs gap-1 text-blue-600 dark:text-blue-300 px-2 py-1 w-fit transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1">
                      Check
                      <span className="text-[13px] text-slate-400 dark:text-slate-500">&#8599;</span>
                    </a>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span 
                        key={tech} 
                        className="px-3 py-1 text-xs font-medium rounded-full text-black border border-black/20 dark:text-white dark:border-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-between w-full">
          <div className="flex flex-row items-center justify-between w-full max-w-5xl mt-10 px-10 border-b border-gray-200 p-2">
            <h2 className="text-sm font-display text-slate-900 font-extralight dark:text-white">
              Github
            </h2>
            <h2 className="text-sm font-display italic text-slate-900 dark:text-white">
              @jethermasidong
            </h2>
          </div>
          <GithubHeatmap />
        </div>
      </section>


      <section id="certifications-gallery" className="min-h-[20vh] pt-10 pb-20">
        <div className="flex flex-col items-center justify-between w-full">
          <div className="flex flex-row items-center justify-between w-full mb-4">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white border-b border-gray-300 mb-5">
              Certifications<span className="text-blue-600 dark:text-blue-300">.</span>
            </h2>
            <a href="/certifications" className="text-sm text-blue-600 dark:text-blue-300 px-3 hover:text-blue-300 transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1">
              All Certifications
              <span className="text-[18px] text-blue-400 dark:text-blue-600">&#8599;</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {Certifications.map((cert, _index) => (
              <div 
                key={cert.id} 
                className="bg-gray-100/50 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden dark:bg-black"
              >
                <div className="flex-1 p-6 rounded-2xl border border-black/20 shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow">
                  <div>
                    <div className="mb-4">
                      <span className="px-2 py-1 bg-blue-50 text-blue-600 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider rounded-md border border-blue-500/50 dark:bg-black">
                        {cert.category}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 mb-2 dark:text-white">
                      {cert.title}
                    </h4>
                    <div className="flex flex-row items-center gap-2 border border-black/20 px-3 py-1 w-fit rounded-full dark:text-white dark:border-white">
                      <img src={cert.logo} alt={`${cert.title} logo`} className="w-4 h-4 object-contain" />
                      <p className="text-xs text-slate-600 dark:text-white">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-row items-center gap-2 mb-2 mt-4 justify-between">
                    <p className="text-xs text-slate-400 font-medium dark:text-white/50">
                      Issued: {cert.date}
                    </p>
                    <a href={cert.link} className="text-xs text-blue-600 dark:text-blue-300 font-medium transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1 cursor-pointer">
                      Verify 
                      <span className="text-[13px] text-slate-400 dark:text-slate-500">&#8599;</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 w-full">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="h-px w-full bg-linear-to-r from-transparent via-gray-300 to-transparent dark:via-gray-800 mb-12" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10">
            <div className="max-w-md">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-300 mb-2 block">
                Get in Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                Jether Masidong<span className="text-blue-600 dark:text-blue-300">.</span>
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-3">
                Open for full-stack development opportunities, collaborations, or discussing new ideas. Let's build something exceptional.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-col gap-2.5 sm:items-end">
              <a
                href="mailto:jethermasidong05@gmail.com"
                className="group inline-flex items-center gap-2 font-mono text-xs text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              >
                <IonIcon name="mail-outline" className="text-sm text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors" />
                <span>Email</span>
                <span className="text-[11px] text-gray-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  &#8599;
                </span>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/in/jethermasidong/"
                className="group inline-flex items-center gap-2 font-mono text-xs text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              >
                <IonIcon name="logo-linkedin" className="text-sm text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors" />
                <span>LinkedIn</span>
                <span className="text-[11px] text-gray-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  &#8599;
                </span>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://github.com/jethermasidong"
                className="group inline-flex items-center gap-2 font-mono text-xs text-gray-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              >
                <IonIcon name="logo-github" className="text-sm text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors" />
                <span>GitHub</span>
                <span className="text-[11px] text-gray-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  &#8599;
                </span>
              </a>

              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.facebook.com/jetherjet.masidong"
                className="group inline-flex items-center gap-2 font-mono text-xs text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              >
                <IonIcon name="logo-facebook" className="text-sm text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors" />
                <span>Facebook</span>
                <span className="text-[11px] text-gray-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  &#8599;
                </span>
              </a>
            </div>
          </div>

          <div className="h-px w-full bg-linear-to-r from-transparent via-gray-200 to-transparent dark:via-gray-800/80 mb-6" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-gray-400 dark:text-gray-500">
            <p>&copy; 2026 Jether Masidong. All rights reserved.</p>
            <p>Baguio City, Philippines</p>
          </div>
        </div>
      </section>
    </div>
  );
}
