import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="main-footer"
      className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 border-t border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-8">
          {/* Left info */}
          <div className="text-center md:text-left space-y-1.5">
            <span className="block font-display text-lg font-bold text-white tracking-wide">
              Malini C
            </span>
            <span className="block font-sans text-xs text-slate-500">
              Software Developer & Java Full Stack Engineer
            </span>
          </div>

          {/* Socials row */}
          <div className="flex gap-4">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-blue-400 transition-colors"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors"
              title="Mail"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-sans text-slate-500">
          <div>
            &copy; {currentYear} Malini C. All rights reserved.
          </div>
          <div className="inline-flex items-center gap-1">
            <span>Crafted with</span>
            <Heart size={10} className="text-red-500 fill-red-500" />
            <span>in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
