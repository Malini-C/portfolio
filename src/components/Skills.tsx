import { Code2, Server, Globe, Database, Cpu, Mail, Terminal, ListTodo } from 'lucide-react';
import { motion } from 'motion/react';
import { skillsData } from '../data';

export default function Skills() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming Languages':
        return <Code2 className="text-blue-600 dark:text-blue-400" size={20} />;
      case 'Java Technologies':
        return <Server className="text-blue-600 dark:text-blue-400" size={20} />;
      case 'Web Technologies & Frontend':
        return <Globe className="text-blue-600 dark:text-blue-400" size={20} />;
      case 'Databases':
        return <Database className="text-blue-600 dark:text-blue-400" size={20} />;
      case 'AI & Computer Vision':
        return <Cpu className="text-blue-600 dark:text-blue-400" size={20} />;
      case 'Email Technologies & IT Support':
        return <Mail className="text-blue-600 dark:text-blue-400" size={20} />;
      case 'Tools & Version Control':
        return <Terminal className="text-blue-600 dark:text-blue-400" size={20} />;
      default:
        return <ListTodo className="text-blue-600 dark:text-blue-400" size={20} />;
    }
  };

  // Counting total technologies
  const totalSkillsCount = skillsData.reduce((total, group) => total + group.skills.length, 0);

  return (
    <section
      id="skills"
      className="py-20 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Technical Skill Inventory
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-indigo-500 rounded-full mx-auto mb-4" />
          <p className="font-sans text-slate-600 dark:text-slate-400">
            A comprehensive list of my technical domain expertise. Grouped for recruiter review, representing concrete skills validated through practical experience.
          </p>
        </div>

        {/* Big Counter banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 p-6 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg shadow-blue-500/10"
        >
          <div className="text-center sm:text-left space-y-1">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-200">
              Validated Competencies
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold">
              Broad Capabilities, Deep Focus
            </h3>
            <p className="font-sans text-xs text-blue-50/80 max-w-md">
              Specialized in backend Java, web frontend structures, relational databases, AI systems, and robust internet delivery stacks.
            </p>
          </div>
          <div className="text-center flex flex-col justify-center items-center sm:border-l sm:border-white/20 sm:pl-12 min-w-[140px]">
            <span className="font-display text-5xl font-extrabold text-blue-100 block">
              {totalSkillsCount}+
            </span>
            <span className="font-mono text-[10px] tracking-wider uppercase text-blue-50">
              Core Technologies
            </span>
          </div>
        </motion.div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((group, groupIdx) => (
            <motion.div
              key={groupIdx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: groupIdx * 0.05, duration: 0.4 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 hover:border-blue-500/30 dark:hover:border-indigo-500/30 hover:shadow-md transition-all duration-300 flex flex-col"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-5 border-b border-slate-100 dark:border-slate-800/80 pb-3">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/40">
                  {getCategoryIcon(group.category)}
                </div>
                <h3 className="font-display font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base leading-tight">
                  {group.category}
                </h3>
              </div>

              {/* Badges container */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {group.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skillIdx}
                    whileHover={{ scale: 1.03 }}
                    className="px-2.5 py-1 text-[11px] font-medium font-sans rounded-md bg-slate-50 hover:bg-blue-50/50 dark:bg-slate-800/60 dark:hover:bg-slate-800/90 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-100 dark:border-slate-800 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
