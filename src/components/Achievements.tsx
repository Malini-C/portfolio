import { Award, BookOpen, Lightbulb, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { achievementsData } from '../data';

export default function Achievements() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'hackathon':
        return <Lightbulb className="text-amber-500" size={22} />;
      case 'publication':
        return <BookOpen className="text-blue-500" size={22} />;
      case 'award':
        return <Trophy className="text-emerald-500" size={22} />;
      default:
        return <Award className="text-blue-500" size={22} />;
    }
  };

  const getTagColor = (type: string) => {
    switch (type) {
      case 'hackathon':
        return 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-100/30';
      case 'publication':
        return 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border-blue-100/30';
      case 'award':
        return 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border-emerald-100/30';
      default:
        return 'bg-slate-50 dark:bg-slate-950/30 text-slate-600 dark:text-slate-400 border-slate-100/30';
    }
  };

  return (
    <section
      id="achievements"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Publications & Academic Honors
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-indigo-500 rounded-full mx-auto mb-4" />
          <p className="font-sans text-slate-600 dark:text-slate-400">
            A chronicle of scientific research presented in international journals/conferences, and prizes won during competitive engineering hackathons and codathons.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto" id="achievements-grid">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 hover:shadow-md transition-all flex items-start gap-5 text-left"
            >
              {/* Type icon wrapper */}
              <div className="p-3 rounded-xl bg-white dark:bg-slate-950 shadow-sm shrink-0">
                {getIcon(item.type)}
              </div>

              {/* Info content */}
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/40 dark:border-slate-800/60 pb-2.5">
                  <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase border ${getTagColor(item.type)}`}>
                    {item.type}
                  </span>
                  <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                    {item.date}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs font-semibold text-blue-600 dark:text-blue-400 leading-none">
                    {item.issuer}
                  </p>
                </div>

                <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
