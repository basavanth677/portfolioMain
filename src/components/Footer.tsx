import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#25243B] text-[#E8EAF0] border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="text-sm font-semibold text-white">
            Designed &amp; Developed by {PERSONAL_INFO.fullName}
          </p>
          <p className="mt-1 text-xs text-[#E8EAF0]/65 tabular-nums">
            &copy; {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8EAF0]/80 hover:text-[#E6A83B] transition-colors duration-150"
          >
            <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8EAF0]/80 hover:text-[#E6A83B] transition-colors duration-150"
          >
            <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
