import { useState } from 'react';
import type { Project } from '../../types/index';
import { Helmet } from 'react-helmet-async';

const IonIcon = 'ion-icon' as any;

export default function Projects() {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const Projects: Project[] = [
    { 
      id: 1, 
      title: "Verilocal", 
      description: "Blockchain Product Verification Strengthening Artisan's Brand Identity and Integrity.", 
      techStack: ["React", "Node JS", "Express", "MYSQL"], 
      image: "/projects/verilocal.png", 
      date: "November 2025", 
      link: "https://theverilocal.online"
    },
    { 
      id: 2, 
      title: "UTPRAS Portal", 
      description: "UTPRAS Program Compliance Portal for CAR Regional and Provincial Offices.", 
      techStack: ["Vue", "Node JS", "Express", "PostgreSQL"], 
      image: "/projects/utpras.png", 
      date: "June 2026", 
      link: ""
    },
    { 
      id: 3, 
      title: "Recom", 
      description: "An AI Product Discovery Engine that will help online shoppers to lessen their search time, decision fatigue, and shopping friction.", 
      techStack: ["Vue", "Node JS", "Express", "Google Gemini"], 
      image: "/projects/recom.png", 
      date: "August 2026", 
      link: "https://github.com/jethermasidong/ai-product-discovery-engine"
    },
    { 
      id: 4, 
      title: "Centre", 
      description: "An AI Study Assistant that i developed using Google Gemini Free Tier Model", 
      techStack: ["Vue", "Node JS", "Express", "Google Gemini"], 
      image: "/projects/centre.png", 
      date: "August 2026", 
      link: "https://ai-study-assistant-u3sk.onrender.com"
    },
    { 
      id: 5, 
      title: "Protekboto", 
      description: "Polling/Voting System that will enhance electoral/voting transparency and integrity with the help of blockchain.", 
      techStack: ["React", "Node JS", "Express", "PostgreSQL"], 
      image: "/projects/protekboto.png", 
      date: "Feb 2026", 
      link: "https://github.com/jethermasidong/onchain-voting-system-frontend"
    },
    {
      id: 6,
      title: "InPlate",
      description: "Philippine Commodity Price & Inflation Analytics using AI for Data Extraction and Data Analytics for charts that track market volatility, price shifts, and inflation trends.",
      techStack: ["React", "Typescript", "NodeJS", "Fastify", "PostgreSQL"],
      image: "/projects/inplate.png",
      date: "September 2026",
      link: "https://github.com/jethermasidong/inplate-b"
    },
    {
      id: 7, 
      title: "Outimein",
      description: "An Internship Tracker that will track students/trainees time in and time out.",
      techStack: ["NextJS", "Supabase"],
      image: "/projects/outimein.png",
      date: "May 2026",
      link: "https://github.com/jethermasidong/internship-tracker-nextjs"
    },
    {
      id: 8,
      title: "Primal",
      description: "Web information system designed to seamlessly connect students with qualified tutors, streamlining the search and scheduling process.",
      techStack: ["PHP", "MySQL"],
      image: "",
      date: "December 2026",
      link: "https://github.com/jethermasidong/tutoring-service-system"
    },
    {
      id: 9,
      title: "Kwarta",
      description: "Simple. Smart. Secure. A Minimalist Budget Tracker for Everyday Life.",
      techStack: ["PHP", "Laravel", "MySQL"],
      image: "",
      date: "April 2026",
      link: "https://github.com/jethermasidong/finance-budget-tracker"
    }
  ];

  return (
    <section
      id="certifications"
      onMouseMove={handleMouseMove}
      className="min-h-screen pt-20 animate-page-in pb-16 w-full relative"
    >
      <Helmet>
        <title>Web, AI, & Blockchain Projects</title>
        <meta name="description" content="Explore web apps, AI tools, and blockchain projects built by Jether." />
      </Helmet>

      {/* Floating Cursor Image Preview (Desktop only) */}
      {hoveredImage && (
        <div
          className="pointer-events-none fixed z-50 hidden md:block w-72 h-44 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-black shadow-xl transition-opacity duration-150"
          style={{
            left: `${cursorPos.x + 24}px`,
            top: `${cursorPos.y + 24}px`,
          }}
        >
          <img
            src={hoveredImage}
            alt="Project preview"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-8">
          <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-300 mb-1 block">
            All of my projects
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white pb-5">
            Projects<span className="text-blue-600 dark:text-blue-300">.</span>
          </h2>
          <div className="h-px w-full bg-linear-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />
        </div>

        {/* Minimalist Single-Column List */}
        <div className="flex flex-col w-full">
          {Projects.map((project) => (
            <div
              key={project.id}
              onMouseEnter={() => project.image && setHoveredImage(project.image)}
              onMouseLeave={() => setHoveredImage(null)}
              className="group relative py-6 px-3 transition-colors duration-200 hover:bg-slate-50/70 dark:hover:bg-white/2 rounded-xl"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                {/* Left: Title, Date & Description */}
                <div className="flex-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
                      <IonIcon name="calendar-outline"></IonIcon>
                      {project.date}
                    </span>
                  </div>

                  <p className="text-slate-600 dark:text-gray-300 font-extralight text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Minimalist Tech Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 text-[11px] rounded-full text-slate-700 border border-slate-300/80 dark:text-slate-300 dark:border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Action Link */}
                {project.link && (
                  <div className="shrink-0 md:self-center">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-300 border-b border-blue-600/40 dark:border-blue-300/40 pb-0.5 transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      Check &#8599;
                    </a>
                  </div>
                )}
              </div>

              {/* Disappearing Bottom Divider */}
              <div className="h-px w-full bg-linear-to-r from-transparent via-slate-200 to-transparent dark:via-slate-800 mt-6" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}