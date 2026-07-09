import { Code2, Github, ExternalLink, Lightbulb, Target, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { projectsData } from '../data';

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Academic & Independent Projects
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-indigo-500 rounded-full mx-auto mb-4" />
          <p className="font-sans text-slate-600 dark:text-slate-400">
            A showcasing of functional systems built throughout my engineering degree, highlighting end-to-end planning, implementation details, and real problem-solving capabilities.
          </p>
        </div>

        {/* Projects Layout - Stacked cards with alternating layouts or beautiful side-by-side bento card layout */}
        <div className="space-y-12 max-w-5xl mx-auto" id="projects-list-container">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="group overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 hover:border-blue-500/30 dark:hover:border-indigo-500/30 shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              {/* Image/Visual Mock Placeholder Column (Lg: 4/12) */}
              <div className="lg:col-span-4 bg-slate-100 dark:bg-slate-950 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-slate-800/60 relative overflow-hidden">
                {/* Visual subtle card pattern */}
                <div className="absolute inset-0 pointer-events-none opacity-5">
                  <svg width="100%" height="100%">
                    <rect width="100%" height="100%" fill="url(#grid-pattern)" />
                  </svg>
                </div>

                <div className="space-y-4 relative z-10 text-left">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-mono text-[10px] uppercase tracking-wider font-semibold">
                    <Code2 size={12} />
                    {project.subtitle}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white leading-tight">
                    {project.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-8 flex items-center gap-3 relative z-10">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-semibold rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white shadow-sm transition-all cursor-pointer"
                  >
                    <Github size={14} />
                    Codebase
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all cursor-pointer"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Functional breakdowns (Lg: 8/12) */}
              <div className="lg:col-span-8 p-6 sm:p-8 space-y-6 text-left">
                {/* 1. Problem Solved */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-amber-500 font-display font-bold text-sm tracking-wide">
                    <Lightbulb size={16} />
                    <span>THE CHALLENGE</span>
                  </div>
                  <p className="font-sans text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-6 border-l-2 border-slate-100 dark:border-slate-800">
                    {project.problemSolved}
                  </p>
                </div>

                {/* 2. Key Features */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-display font-bold text-sm tracking-wide">
                    <Target size={16} />
                    <span>KEY CAPABILITIES</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-6">
                    {project.features.map((feature, featureIdx) => (
                      <div key={featureIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 leading-normal">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0 mt-1.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. My Contribution */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-emerald-500 font-display font-bold text-sm tracking-wide">
                    <Cpu size={16} />
                    <span>MY CONTRIBUTIONS</span>
                  </div>
                  <p className="font-sans text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                    {project.contribution}
                  </p>
                </div>

                {/* 4. Tech Stack tags */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-2" id={`project-tags-${idx}`}>
                  <span className="font-mono text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mr-2">
                    TECH STACK:
                  </span>
                  {project.technologies.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-2 py-0.5 text-[10px] font-sans font-medium rounded-md bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
