import { useState } from 'react';
import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterType = 'all' | 'web' | 'academic';

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<FilterType>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="bg-[#25243B] py-20 sm:py-24 text-white border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#E6A83B] uppercase">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Projects
            </h2>
            <p className="mt-3 text-base text-[#E8EAF0]/75">
              Practical web applications, interactive browser experiences, and academic engineering work.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex self-start rounded-lg bg-[#1B1A2D] p-1 border border-white/10"
          >
            {[
              { id: 'all' as const, label: 'All Projects' },
              { id: 'web' as const, label: 'Web & Interactive' },
              { id: 'academic' as const, label: 'Academic' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-[#E6A83B] text-[#25243B]'
                      : 'text-[#E8EAF0]/75 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const hasFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#1B1A2D] transition-all duration-200 hover:-translate-y-1 hover:border-[#E6A83B]/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#31304D]">
                  {!hasFailed ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#25243B] to-[#31304D] p-6 text-center">
                      <Layers className="h-10 w-10 text-[#E6A83B]" aria-hidden="true" />
                      <p className="mt-3 font-display text-sm font-semibold text-white">
                        {project.title}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1A2D]/70 via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-[#E8EAF0]/65">
                    <span className="font-mono tabular-nums text-[#E6A83B]">
                      0{index + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-white [text-wrap:balance]">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#E8EAF0]/75">
                    {project.description}
                  </p>

                  {project.technologies.length > 0 && (
                    <div className="mt-5 border-t border-white/10 pt-4 text-xs font-medium text-[#E8EAF0]/80">
                      <span className="text-[#E8EAF0]/50">Technologies: </span>
                      {project.technologies.map((tech, techIdx) => (
                        <span key={tech}>
                          {techIdx > 0 && (
                            <span aria-hidden="true" className="mx-1.5 text-white/30">
                              ·
                            </span>
                          )}
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#E6A83B] px-4 py-2 text-xs font-semibold text-[#25243B] whitespace-nowrap shrink-0 hover:bg-[#D49529] transition-colors duration-150 cursor-pointer"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>

                    <span
                      className="inline-flex items-center gap-1.5 text-xs text-[#E8EAF0]/55 truncate"
                      title={project.githubUrl ? 'Repository linked' : 'Link placeholder'}
                    >
                      <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">
                        {project.githubUrl ? 'Repo Ready' : 'Link Placeholder'}
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
