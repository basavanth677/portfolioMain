import { useEffect, useState } from 'react';
import { ExternalLink, FolderGit2, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B1A2D]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E8EAF0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#25243B] text-white shadow-md hover:bg-[#31304D] transition-colors duration-150 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#25243B]">
          {!imageFailed ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-white">
              <Layers className="h-12 w-12 text-[#E6A83B]" aria-hidden="true" />
              <p className="mt-3 font-display text-lg font-semibold">{project.title}</p>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-wider text-[#E6A83B] uppercase">
            {project.categoryLabel}
          </p>

          <h3
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-bold text-[#25243B]"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-[#25243B]/80">
            {project.description}
          </p>

          <div className="mt-6">
            <h4 className="text-xs font-bold tracking-wide text-[#25243B]/60 uppercase">
              Key Focus Areas
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#25243B]/85">
              {project.highlights.map((item, idx) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-xs font-semibold text-[#B37B16] tabular-nums shrink-0"
                  >
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.technologies.length > 0 && (
            <div className="mt-6 border-t border-[#E8EAF0] pt-4 text-xs font-medium text-[#25243B]/80">
              <span className="font-semibold text-[#25243B]">Technologies: </span>
              {project.technologies.join(' · ')}
            </div>
          )}

          <div className="mt-6 rounded-xl border border-[#E8EAF0] bg-[#F6F7FA] p-4">
            <p className="text-xs font-bold text-[#25243B]">Project Links</p>
            <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#25243B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#31304D]"
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  <span>View Repository</span>
                </a>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#25243B]/25 bg-white px-3.5 py-2 text-xs text-[#25243B]/70">
                  <FolderGit2 className="h-4 w-4 shrink-0 text-[#25243B]/50" aria-hidden="true" />
                  <span>{project.githubUrlPlaceholder}</span>
                </div>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E6A83B] px-4 py-2 text-xs font-semibold text-[#25243B] hover:bg-[#D49529]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#25243B]/25 bg-white px-3.5 py-2 text-xs text-[#25243B]/70">
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#25243B]/50" aria-hidden="true" />
                  <span>{project.liveDemoUrlPlaceholder}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
