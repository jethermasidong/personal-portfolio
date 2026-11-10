import { useState } from "react";

const imageModules = import.meta.glob('/src/assets/gallery/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG}', { 
  eager: true, 
  query: '?url',
  import: 'default' 
});

const IonIcon = 'ion-icon' as any;
import GithubHeatmap from "../components/GithubHeatmap";
import { Techstacks, Projects, experiencesData, Certifications } from "../data/portfolio.ts";

export default function Homepage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const galleryItems = Object.keys(imageModules).map((path, index) => {
    const imageUrl = imageModules[path] as string; 
    return {
      id: index + 1,
      src: imageUrl,
      alt: path.split('/').pop()?.split('.')[0] || `Gallery image ${index + 1}`
    };
  });

  const nextSlide = () => {
    if (galleryItems.length <= 5) return;
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const prevSlide = () => {
    if (galleryItems.length <= 5) return;
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };


  return (
    <div className="flex flex-col gap-20">
      <section id="home" className="flex flex-col justify-center min-h-[70vh] animate-page-in">
        <div className="flex flex-col items-center">
          <div className="flex flex-col md:flex-row justify-center items-center">
            <img src="/profile.png" alt="Profile" className="px-2 py-2 w-65 h-82 md:h-102 md:w-85 rounded-2xl" />
            <div className="flex flex-col p-5">
              <div className="text-5xl md:text-2xl font-display font-extrabold text-slate-900 mb-2 tracking-tight h-auto">
                <div className="flex flex-col md:flex-row justify-between items-center p-5">
                  <div className="flex flex-row justify-center items-center gap-1">
                    <h1 className="text-2xl dark:text-white">Jether Masidong</h1>
                    <img src="verified.png" alt="Profile" className="w-4 h-4 mt-1" />
                  </div>
                  <span className="text-blue-600 text-2xl dark:text-blue-300">Full-Stack Developer</span>
                </div>
                <div className="p-5 max-w-xl md:w-157 mb-2 mx-auto flex flex-col items-center text-center">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-row items-center gap-3 w-full">
                <div className="flex flex-row items-center text-black border-black/20 border-b w-full md:w-fit px-3 md:px-5 py-2 gap-1 dark:border-white dark:text-white">
                  <IonIcon name="pin-outline"></IonIcon>
                  <span className="text-xs truncate">Baguio City, Philippines.</span>
                </div>
                <div className="flex flex-row items-center text-black border-black/20 border-b w-full md:w-fit px-3 md:px-5 py-2 gap-1 dark:border-white dark:text-white">
                  <IonIcon name="call-outline"></IonIcon>
                  <span className="text-xs">09622635703</span>
                </div>
                <a 
                  target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/jethermasidong/"
                  className="flex flex-row items-center border-b text-black border-blue-600 dark:border-blue-300 w-full md:w-fit px-3 md:px-5 py-2 transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1 gap-1 dark:text-white"
                >
                  <IonIcon name="logo-linkedin"></IonIcon>
                  <span className="text-xs">LinkedIn</span>
                </a>
                <a 
                  href="/resume.pdf" 
                  download="Jether Masidong - Resume.pdf"
                  className="flex flex-row items-center border-b text-black border-blue-600 dark:border-blue-300 w-full md:w-fit px-3 md:px-5 py-2 transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1 gap-1 dark:text-white"
                >
                  <IonIcon name="document-text-outline"></IonIcon>
                  <span className="text-xs">Download CV</span>
                </a>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border border-gray-300 p-4 mt-4 items-center shadow-sm w-full">
            <div className="md:col-span-3 bg-white p-4 shadow-sm h-full flex flex-col justify-center dark:bg-black">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-1 dark:text-blue-300">Education</span>
              <h4 className="text-sm font-bold text-slate-900 leading-tight dark:text-white">Bachelor of Science in Information Technology</h4>
              <p className="text-xs text-slate-600 mt-1 dark:text-white">University of the Cordilleras | 2023 – 2026</p>
            </div>
            <div className="md:col-span-3 bg-white p-4 shadow-sm h-full flex flex-col justify-center dark:bg-black">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-1 dark:text-blue-300">Recent Training</span>
              <h4 className="text-sm font-bold text-slate-900 leading-tight dark:text-white">Data Analytics Level III</h4>
              <p className="text-xs text-slate-600 mt-1 dark:text-white">Blue Phenix Skills Training Center | September 2026</p>
            </div>
            <div className="md:col-span-3 bg-white p-4 shadow-sm h-full flex flex-col justify-center dark:bg-black">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-1 dark:text-blue-300">Recent Certification</span>
              <h4 className="text-sm font-bold text-slate-900 leading-tight dark:text-white">NCIII Web Development</h4>
              <p className="text-xs text-slate-600 mt-1 dark:text-white">TESDA | August 2026</p>
            </div>
            <div className="md:col-span-3 bg-white p-4 shadow-sm h-full flex flex-col justify-center dark:bg-black">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-1 dark:text-blue-300">Current Focus</span>
              <h4 className="text-sm font-bold text-slate-900 leading-tight dark:text-white">Full Stack and AI Systems</h4>
              <p className="text-xs text-slate-600 mt-1 dark:text-white">Building scalable web apps & AI integrations</p>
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
          <div className="lg:col-span-6 flex flex-col md:mt-11">
            <div className="w-full">
              <div className="flex flex-col p-5 grow dark:bg-black">
                {experiencesData.map((exp, index) => {
                  const isEven = index % 2 === 0; 
                  const isLast = index === experiencesData.length - 1; 

                  return (
                    <div key={exp.id} className="relative w-full pb-8">                 
                      <div 
                        className={`absolute top-0 w-full h-full border-slate-300 border-dotted ${
                          isEven 
                            ? 'border-l-2 border-b-2' 
                            : 'border-r-2 border-b-2' 
                        } ${isLast ? 'border-b-0' : ''}`}
                      ></div>

                      <div className={`relative flex pt-10 ${isEven ? 'justify-start' : 'justify-end'}`}>
                        <div 
                          className={`absolute top-18 w-3 h-3 rounded-full border-2 bg-white dark:bg-black z-10 ${
                            exp.current ? 'border-blue-600 dark:border-blue-300 shadow-[0_0_6px_rgba(37,99,235,0.4)]' : 'border-slate-300'
                          } ${isEven ? '-left-1.5' : '-right-1.5'}`}
                        ></div>

                        <div className={`w-[70%] sm:w-[55%] bg-white dark:bg-black p-4 rounded-xl border border-slate-200 shadow-sm z-10 hover:shadow-xl transition-shadow ${
                          isEven ? 'ml-6 text-left' : 'mr-6 text-right'
                        }`}>
                          <h3 className="text-sm font-bold text-slate-900 mb-0.5 dark:text-white">{exp.role}</h3>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mb-2 dark:text-blue-300">{exp.date}</p>
                          <p className="text-slate-600 text-xs leading-relaxed dark:text-white/50">{exp.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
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
            All Projects &rarr;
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
                      className="text-xs gap-1 border text-blue-600 dark:text-blue-300 rounded-md px-2 py-1 w-fit transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1">
                      Check &rarr;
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


      <section id="certifications-gallery" className="min-h-[60vh] pt-10 pb-20">
        <div className="flex flex-col items-center justify-between w-full">
          <div className="flex flex-row items-center justify-between w-full mb-4">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white border-b border-gray-300 mb-5">
              Certifications<span className="text-blue-600 dark:text-blue-300">.</span>
            </h2>
            <a href="/certifications" className="text-sm text-blue-600 dark:text-blue-300 px-3 hover:text-blue-300 transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1">
              All Certifications &rarr;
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
                      Verify &rarr;
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-row items-center justify-between w-full mt-10 mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white border-b border-gray-300">
              Gallery<span className="text-blue-600 dark:text-blue-300">.</span>
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={prevSlide}
                className="p-2 rounded-full border border-blue-600 dark:border-blue-300 transition-transform duration-500 hover:scale-110 cursor-pointer"
                aria-label="Previous slide"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 dark:text-white text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={nextSlide}
                className="p-2 rounded-full border border-blue-600 dark:border-blue-300 transition-transform duration-500 hover:scale-110 cursor-pointer"
                aria-label="Next slide"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 dark:text-white text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {galleryItems.length === 0 ? (
            <p className="text-slate-500 self-start">No images found in the gallery folder.</p>
          ) : (
            <div className="relative w-full overflow-hidden py-4">
              <div className="flex items-center justify-center gap-4 transition-all duration-500 ease-in-out">
                {[-2, -1, 0, 1, 2].map((offset) => {
                  const itemIndex = (currentIndex + offset + galleryItems.length) % galleryItems.length;
                  const item = galleryItems[itemIndex];
                  
                  return (
                    <div 
                      key={`${item.id}-${offset}`}
                      onClick={() => {
                        if (offset === 0) setSelectedImage(item.src);
                        else if (offset > 0) nextSlide();
                        else prevSlide();
                      }}
                      className={`relative aspect-square overflow-hidden rounded-2xl border border-slate-200 shadow-md bg-gray-100 cursor-pointer transition-all duration-500 ${
                        offset === 0 
                          ? 'w-1/3 md:w-1/4 z-20 scale-105 shadow-xl opacity-100 filter-none' 
                          : Math.abs(offset) === 1
                          ? 'w-1/4 md:w-1/5 z-10 opacity-75 blur-[1px] hover:blur-none'
                          : 'w-1/5 md:w-1/6 z-0 opacity-40 blur-[3px] hidden md:block'
                      }`}
                    >
                      <img 
                        src={item.src} 
                        alt={item.alt} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {selectedImage && (
        <div 
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm transition-opacity"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full flex flex-col items-center">
            <button 
              className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
              onClick={() => setSelectedImage(null)}
            >
              <span className="text-sm font-medium uppercase tracking-wider">Close</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <img 
              src={selectedImage} 
              alt="Preview" 
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()} 
            />
          </div>
        </div>
      )}

      <section id="contact" className="min-h-[10vh] py-12">
        <div className="flex flex-col p-8 md:p-12 bg-white dark:bg-black w-full transition-colors">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 dark:border-gray-800 pb-8 mb-4 gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-300 mb-2 block">Get in Touch</span>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Jether Masidong<span className="text-blue-600 dark:text-blue-300">.</span>
              </h2>
              <p className="text-sm text-slate-600 dark:text-gray-400 max-w-sm mt-2 mb-5">
                Open for full-stack development opportunities, collaborations, or discussing new ideas. Let's build something exceptional.
              </p>
            </div>
            <div className="flex flex-col text-md text-black dark:text-white">
              <div className="flex flex-row items-center gap-1">
                <IonIcon name="mail-outline"></IonIcon>
                <a target="_blank" rel="noopener noreferrer" href="mailto:jethermasidong05@gmail.com" className="hover:text-blue-600 transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1">Email &#8599; </a>
              </div>
              <div className="flex flex-row items-center gap-1">
                <IonIcon name="logo-linkedin"></IonIcon>
                <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/jethermasidong/" className="hover:text-blue-600 transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1">LinkedIn &#8599; </a>
              </div>
              <div className="flex flex-row items-center gap-1">
                <IonIcon name="logo-github"></IonIcon>
                <a target="_blank" rel="noopener noreferrer" href="https://github.com/jethermasidong" className="hover:text-blue-600 transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1">Github &#8599; </a>
              </div>
              <div className="flex flex-row items-center gap-1">
                <IonIcon name="logo-facebook"></IonIcon>
                <a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/jetherjet.masidong" className="hover:text-blue-600 transition ease-in-out duration-100 hover:scale-100 hover:-translate-y-1">Facebook &#8599; </a>
              </div>
            </div>
          </div>
          <div className="justify-center flex flex-row text-sm italic">
            <p>Copyright @2026. Jether Masidong</p>
          </div>
        </div>
      </section>
    </div>
  );
}
