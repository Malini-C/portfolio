import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { experienceData } from '../data';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Professional Experience
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-indigo-500 rounded-full mx-auto mb-4" />
          <p className="font-sans text-slate-600 dark:text-slate-400">
            A history of my technical internships and traineeships. These positions demonstrate hands-on team operations, practical development skillsets, and professional dedication.
          </p>
        </div>

        {/* Timeline Structure */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8 border-l-2 border-slate-100 dark:border-slate-800 space-y-12" id="experience-timeline">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative"
            >
              {/* Floating Node Badge */}
              <div className="absolute -left-11 sm:-left-13 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white shadow-md shadow-blue-500/15">
                <Briefcase size={16} />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 hover:shadow-md transition-shadow">
                {/* Meta details header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 border-b border-slate-200/40 dark:border-slate-800/60 pb-4">
                  <div className="space-y-1 text-left">
                    <span className="font-mono text-xs text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">
                      {exp.company}
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {exp.role}
                    </h3>
                  </div>

                  {/* Time + Location Badges */}
                  <div className="flex flex-wrap gap-2 md:text-right" id={`meta-badges-${idx}`}>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-full bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/50">
                      <Calendar size={12} className="text-slate-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-full bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800/50">
                      <MapPin size={12} className="text-slate-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2.5 mb-6 text-left" id={`bullets-${idx}`}>
                  {exp.responsibilities.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <CheckCircle2 size={16} className="text-blue-500 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies section */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/30 dark:border-slate-800/30" id={`tech-list-${idx}`}>
                  <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 font-semibold tracking-wider uppercase mr-2">
                    TECHNOLOGIES:
                  </span>
                  {exp.technologies.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-2.5 py-0.5 text-xs font-sans rounded-md bg-blue-50/50 dark:bg-slate-800/50 text-blue-600 dark:text-blue-400 border border-blue-100/30 dark:border-slate-800"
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
