import { useEffect, useState } from "react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Briefcase,
  Award,
  Code,
  GraduationCap,
} from "lucide-react";
import { motion } from "motion/react";
import { personalInfo } from "../data";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = personalInfo.targetRoles;

  useEffect(() => {
    const activeRole = roles[roleIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(activeRole.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedText(activeRole.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 100);
    }

    // Handle full typing
    if (!isDeleting && charIndex === activeRole.length) {
      // Pause before deleting
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex, roles]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Malini C RESUME.pdf";
    link.download = "Malini C RESUME.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      {/* Decorative Professional SVG Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-20"
        id="hero-background-svg"
      >
        <svg
          width="100%"
          height="100%"
          className="w-full h-full text-slate-300 dark:text-slate-800"
        >
          <defs>
            <pattern
              id="grid-pattern"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="radial-grad" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor="rgb(79, 70, 229)"
                stopOpacity="0.15"
              />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          <circle cx="50%" cy="50%" r="40%" fill="url(#radial-grad)" />
          {/* Animated node networks */}
          <g className="animate-pulse">
            <circle cx="20%" cy="30%" r="3" fill="#3b82f6" />
            <circle cx="80%" cy="40%" r="4" fill="#4f46e5" />
            <circle cx="70%" cy="80%" r="3" fill="#2563eb" />
            <circle cx="15%" cy="75%" r="5" fill="#3b82f6" />
          </g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 py-12 flex flex-col items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Main Info */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 text-blue-600 dark:text-blue-400 font-mono text-xs tracking-wider uppercase"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Available for Immediate Opportunities</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                Malini C
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="h-10 text-xl sm:text-2xl font-display font-medium text-slate-700 dark:text-slate-200"
            >
              <span>I am a </span>
              <span className="text-blue-600 dark:text-blue-400 font-semibold">
                {typedText}
              </span>
              <span className="animate-blink font-light text-blue-600 dark:text-blue-400">
                |
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="max-w-2xl mx-auto lg:mx-0 text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed"
            >
              {personalInfo.summary}
            </motion.p>

            {/* Quick social links */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex justify-center lg:justify-start items-center gap-4 pt-2"
              id="hero-social-links"
            >
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-cyan-400 hover:bg-white dark:hover:bg-slate-800/50 transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/50 transition-colors"
                title="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <span className="text-xs font-mono text-slate-400 dark:text-slate-600 hidden sm:inline">
                Namakkal, Tamil Nadu, India
              </span>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
              id="hero-cta-buttons"
            >
              <button
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 font-medium cursor-pointer shadow-md shadow-blue-500/10 group transition-all"
              >
                View Projects
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>

              <button
                onClick={handleDownload}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/50 font-medium cursor-pointer transition-all"
                title="Print optimized recruiter resume"
              >
                <Download size={18} />
                Get Resume
              </button>
            </motion.div>
          </div>

          {/* Graphic Side */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative w-full max-w-[380px] h-[380px] flex items-center justify-center"
            >
              {/* Spinning visual orbits */}
              <div className="absolute inset-0 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-full animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-4 border border-dashed border-blue-200 dark:border-blue-900/50 rounded-full animate-[spin_25s_linear_infinite_reverse]" />

              {/* Glowing central orb */}
              <div className="absolute h-56 w-56 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 blur-2xl opacity-10 dark:opacity-20 animate-pulse" />

              {/* Central Card mockup showcasing statistics */}
              <div className="absolute h-64 w-64 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-xl p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Code size={20} />
                  </div>
                  <span className="font-mono text-[10px] text-emerald-500 font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30">
                    ONLINE PORTFOLIO
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="block font-mono text-xs text-slate-400 dark:text-slate-500 leading-none">
                    ENGINEERING CGPA
                  </span>
                  <span className="block font-display text-4xl font-bold text-slate-800 dark:text-white">
                    8.1{" "}
                    <span className="text-sm font-sans text-slate-400">
                      / 10
                    </span>
                  </span>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 grid grid-cols-2 gap-2">
                  <div className="text-left">
                    <span className="block font-mono text-[9px] text-slate-400 dark:text-slate-500">
                      PROJECTS
                    </span>
                    <span className="block font-display text-lg font-bold text-slate-800 dark:text-white">
                      3 Real
                    </span>
                  </div>
                  <div className="text-left">
                    <span className="block font-mono text-[9px] text-slate-400 dark:text-slate-500">
                      PAPERS
                    </span>
                    <span className="block font-display text-lg font-bold text-slate-800 dark:text-white">
                      2 Published
                    </span>
                  </div>
                </div>
              </div>

              {/* Tiny floating badges around orb */}
              <div className="absolute top-8 left-0 animate-bounce p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-md flex items-center gap-1.5">
                <Briefcase size={14} className="text-amber-500" />
                <span className="text-[10px] font-medium text-slate-700 dark:text-slate-300">
                  Java Developer
                </span>
              </div>

              <div className="absolute bottom-8 right-0 animate-bounce p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-md flex items-center gap-1.5 [animation-delay:1s]">
                <Award size={14} className="text-emerald-500" />
                <span className="text-[10px] font-medium text-slate-700 dark:text-slate-300">
                  6 Certifications
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
