import { GraduationCap, Calendar, MapPin, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { educationData } from '../data';

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Educational Background
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-indigo-500 rounded-full mx-auto mb-4" />
          <p className="font-sans text-slate-600 dark:text-slate-400">
            A comprehensive look at my formal academic history, specialized study tracks, and achievements.
          </p>
        </div>

        {/* Education grid timeline */}
        <div className="max-w-4xl mx-auto space-y-8" id="education-container">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 hover:border-blue-500/20 dark:hover:border-indigo-500/20 transition-all flex flex-col sm:flex-row gap-6 items-start"
            >
              {/* Big Icon Shield */}
              <div className="h-12 w-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                <GraduationCap size={24} />
              </div>

              {/* Main content */}
              <div className="space-y-3 flex-1 text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/40 dark:border-slate-800/60 pb-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight">
                      {edu.degree}
                    </h3>
                    <p className="font-sans text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {edu.institution}
                    </p>
                  </div>

                  {/* Time + Place tags */}
                  <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 text-slate-500">
                      <Calendar size={10} />
                      {edu.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 text-slate-500">
                      <MapPin size={10} />
                      {edu.location}
                    </span>
                  </div>
                </div>

                {/* Score badge / grade */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold border border-emerald-100/30">
                  <Star size={12} className="fill-emerald-500 text-emerald-500" />
                  <span>{edu.grade}</span>
                </div>

                {/* description / details */}
                <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed leading-normal">
                  {edu.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
