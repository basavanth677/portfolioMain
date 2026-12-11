import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Github, Linkedin, Terminal } from 'lucide-react';
import { HERO_CONTENT, PERSONAL_INFO } from '../data/portfolio';

export default function Hero() {
  const [imageError, setImageError] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#25243B] text-white border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(230,168,59,0.12),transparent_45%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-[#E6A83B]">
              {HERO_CONTENT.intro}
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.5rem,4.8vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              {HERO_CONTENT.name}
            </h1>

            <p className="mt-4 text-base font-semibold tracking-wide text-[#E8EAF0] sm:text-lg [text-wrap:balance]">
              {HERO_CONTENT.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#E8EAF0]/80">
              {HERO_CONTENT.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E6A83B] px-6 py-3 text-sm font-semibold text-[#25243B] whitespace-nowrap shrink-0 hover:bg-[#D49529] transition-colors duration-150 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E8EAF0]/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-white/10 hover:border-[#E8EAF0]/50 transition-colors duration-150 cursor-pointer"
              >
                <span>Let's Connect</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#E8EAF0]/85 hover:text-[#E6A83B] transition-colors duration-150"
                aria-label="Basavanth Reddy on GitHub"
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <span aria-hidden="true" className="text-white/25">
                /
              </span>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#E8EAF0]/85 hover:text-[#E6A83B] transition-colors duration-150"
                aria-label="Basavanth Reddy on LinkedIn"
              >
                <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <span aria-hidden="true" className="hidden sm:inline text-white/25">
                /
              </span>

              <span className="hidden sm:inline text-sm text-[#E8EAF0]/70">
                {PERSONAL_INFO.university} · {PERSONAL_INFO.shortLocation}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#1B1A2D] shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:flex-1">
                {!imageError ? (
                  <img
                    src={HERO_CONTENT.heroImage}
                    alt={HERO_CONTENT.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#25243B] via-[#1B1A2D] to-[#31304D] p-8 text-center">
                    <Code2 className="h-12 w-12 text-[#E6A83B]" aria-hidden="true" />
                    <p className="mt-3 font-display text-base font-semibold text-white">
                      Artificial Intelligence &amp; Software Systems
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1B1A2D] via-[#1B1A2D]/20 to-transparent"
                />
              </div>

              <div className="border-t border-white/10 bg-[#1B1A2D]/95 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between text-xs text-[#E8EAF0]/75">
                  <span className="inline-flex items-center gap-2 font-mono text-[#E6A83B]">
                    <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>student_profile.py</span>
                  </span>
                  <span>{PERSONAL_INFO.academicLevel}</span>
                </div>
                <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-[#E8EAF0]/90">
                  <code>{`specialization = "AI & Machine Learning"\nuniversity     = "REVA University"\nstack          = ["Python", "Java", "C", "Web", "Supabase", "MySQL"]`}</code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
