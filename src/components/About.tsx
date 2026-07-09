import {
  GraduationCap,
  Award,
  BookOpen,
  Users,
  Terminal,
  Server,
} from "lucide-react";
import { motion } from "motion/react";
import { personalInfo } from "../data";

export default function About() {
  const pillars = [
    {
      icon: <Server className="text-blue-600 dark:text-blue-400" size={24} />,
      title: "Java & Backend Excellence",
      description:
        "Strong foundations in Core Java, JDBC, Servlets, and JSP. Capable of building scalable transactional algorithms and handling enterprise logic.",
    },
    {
      icon: <BookOpen className="text-blue-600 dark:text-blue-400" size={24} />,
      title: "Proven Technical Trainer",
      description:
        "Delivered Java Full Stack lectures to professional students. Explaining complex data structures and OOP concepts highlights absolute technical mastery.",
    },
    {
      icon: <Terminal className="text-blue-600 dark:text-blue-400" size={24} />,
      title: "Infrastructure & Troubleshooting",
      description:
        "Hands-on training in DNS management, SMTP servers, and email deliverability protocols (SPF, DKIM, DMARC) with system diagnostics exposure.",
    },
    {
      icon: <Users className="text-blue-600 dark:text-blue-400" size={24} />,
      title: "Active Research Presenter",
      description:
        "Published and presented 2 scientific papers at international engineering conferences (ICOST & ICCBIET) specializing in AI models and data lakes.",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Professional Profile
          </h2>
          <div className="h-1 w-12 bg-blue-600 dark:bg-indigo-500 rounded-full mx-auto mb-4" />
          <p className="font-sans text-slate-600 dark:text-slate-400">
            A comprehensive overview of key capabilities and professional
            credentials that make me a strong fit for your development team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Text Column */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Who is Malini C?
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              I am a Computer Science and Engineering graduate with an active
              passion for engineering robust software backends, designing
              relational schemas, and developing user-friendly frontend
              interfaces.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              My professional journey includes delivering intensive Java Full
              Stack training at United Soft Tech and resolving DNS
              configurations during my Software Engineering Traineeship at
              Webberax. I am a highly analytical, self-driven engineer eager to
              write clean, maintainable code.
            </p>

            {/* Quick credentials cards */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-1">
                  <GraduationCap size={18} />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    Education
                  </span>
                </div>
                <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                  B.E. CSE
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  CGPA: 8.1 / 10.0
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-1">
                  <Award size={18} />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    Key Honor
                  </span>
                </div>
                <span className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                  IIT Kharagpur
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  IoT Topper + Silver
                </span>
              </div>
            </div>
          </div>

          {/* Right Cards Pillar Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 hover:border-blue-500/30 dark:hover:border-indigo-500/30 shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <div className="mb-4 p-2.5 rounded-xl bg-white dark:bg-slate-950 inline-block shadow-sm">
                  {pillar.icon}
                </div>
                <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                  {pillar.title}
                </h4>
                <p className="font-sans text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
