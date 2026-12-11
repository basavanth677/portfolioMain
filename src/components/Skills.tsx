import { Code2, Cpu, Database, Globe } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

const GROUP_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  'web-backend': Globe,
  'core-cs': Cpu,
  database: Database,
};

export default function Skills() {
  return (
    <section id="skills" className="bg-white py-20 sm:py-24 border-b border-[#E8EAF0]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#E6A83B] uppercase">
            Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25243B] sm:text-4xl [text-wrap:balance]">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-[#25243B]/75">
            Foundational languages, web technologies, databases, and computer science concepts developed through coursework and projects.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            return (
              <div
                key={group.id}
                className="group rounded-2xl border border-[#E8EAF0] bg-[#F6F7FA]/70 p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25243B]/25 hover:bg-white"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25243B] text-[#E6A83B] transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#25243B]">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#25243B]/65">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 divide-y divide-[#E8EAF0] border-t border-[#E8EAF0]">
                  {group.skills.map((skill, skillIdx) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between py-3 text-sm font-semibold text-[#25243B]"
                    >
                      <span>{skill}</span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs font-medium text-[#25243B]/40 tabular-nums"
                      >
                        0{skillIdx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
