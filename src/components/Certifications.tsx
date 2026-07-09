import { Award, ShieldAlert, GraduationCap, Server, Cloud, Globe, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { certificationsData } from '../data';

export default function Certifications() {
  const getCertIcon = (name: string) => {
    const nameLower = name.toLowerCase();
    if (nameLower.includes('full stack') || nameLower.includes('wipro')) {
      return <Server className="text-blue-600 dark:text-blue-400" size={20} />;
    }
    if (nameLower.includes('internet of things') || nameLower.includes('iot')) {
      return <Cpu className="text-blue-600 dark:text-blue-400" size={20} />;
    }
    if (nameLower.includes('database') || nameLower.includes('dbms')) {
      return <Server className="text-blue-600 dark:text-blue-400" size={20} />;
    }
    if (nameLower.includes('cloud')) {
      return <Cloud className="text-blue-600 dark:text-blue-400" size={20} />;
    }
    if (nameLower.includes('frontend') || nameLower.includes('fundamentals')) {
      return <Globe className="text-blue-600 dark:text-blue-400" size={20} />;
    }
    return <GraduationCap className="text-blue-600 dark:text-blue-400" size={20} />;
  };

  return (
    <section
      id="certifications"
      className="py-20 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Professional Certifications
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-indigo-500 rounded-full mx-auto mb-4" />
          <p className="font-sans text-slate-600 dark:text-slate-400">
            Industry-validated certifications demonstrating specialized credentials across software engineering, cloud, database systems, and IoT.
          </p>
        </div>

        {/* Certifications grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="certifications-grid">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 hover:border-blue-500/30 dark:hover:border-indigo-500/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Card Icon Header */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 inline-flex">
                    {getCertIcon(cert.name)}
                  </div>

                  {/* Elite banner for NPTEL */}
                  {cert.name.toLowerCase().includes('elite') && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 font-mono text-[9px] font-bold border border-amber-100/30">
                      ★ ELITE CREDENTIAL
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 text-left">
                  <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-snug group-hover:text-blue-600">
                    {cert.name}
                  </h3>
                  <p className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                    Issued By: {cert.issuer}
                  </p>
                </div>

                <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed text-left">
                  {cert.details}
                </p>
              </div>

              {/* Verified Ribbon Footer */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 text-slate-400 dark:text-slate-600">
                <Award size={14} className="text-blue-500/70" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-wider">
                  Verified Technical Asset
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
