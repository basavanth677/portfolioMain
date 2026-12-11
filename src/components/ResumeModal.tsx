import { useEffect } from 'react';
import { ExternalLink, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS_AND_ACHIEVEMENTS,
  EDUCATION_TIMELINE,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B1A2D]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E8EAF0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E8EAF0] bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <h2 id="resume-modal-title" className="font-display text-lg font-bold text-[#25243B]">
              Resume Summary
            </h2>
            <p className="text-xs text-[#25243B]/60">
              Printable profile generated from verified portfolio details
            </p>
          </div>

          <div className="flex items-center gap-2">
            {PERSONAL_INFO.resumePdfUrl && (
              <a
                href={PERSONAL_INFO.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8EAF0] px-3.5 py-2 text-xs font-semibold text-[#25243B] hover:bg-[#F6F7FA]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E6A83B] px-3.5 py-2 text-xs font-semibold text-[#25243B] hover:bg-[#D49529] transition-colors duration-150 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8EAF0] text-[#25243B] hover:bg-[#F6F7FA] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div id="resume-print-sheet" className="space-y-6 p-6 sm:p-8 text-[#25243B]">
          <div className="border-b border-[#E8EAF0] pb-5">
            <h3 className="font-display text-2xl font-extrabold">{PERSONAL_INFO.fullName}</h3>
            <p className="mt-1 text-sm font-semibold text-[#25243B]/80">
              {PERSONAL_INFO.degree} in {PERSONAL_INFO.specialization} · {PERSONAL_INFO.university}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#25243B]/70">
              <span>{PERSONAL_INFO.location}</span>
              <span aria-hidden="true">·</span>
              <span>{PERSONAL_INFO.email}</span>
              <span aria-hidden="true">·</span>
              <span>{PERSONAL_INFO.phone}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#25243B]/75">
              <span>GitHub: github.com/basavanth677</span>
              <span aria-hidden="true">·</span>
              <span>LinkedIn: linkedin.com/in/basavanth-reddy-a82a8a392</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider text-[#E6A83B] uppercase">
              Education
            </h4>
            <div className="mt-3 space-y-2.5">
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.id} className="flex flex-col justify-between gap-1 sm:flex-row">
                  <div>
                    <p className="text-sm font-bold">{edu.degree}</p>
                    <p className="text-xs text-[#25243B]/75">{edu.institution}</p>
                  </div>
                  {edu.periodOrStatus && (
                    <p className="text-xs font-semibold text-[#25243B]/70">
                      {edu.periodOrStatus}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider text-[#E6A83B] uppercase">
              Technical Skills
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="rounded-lg border border-[#E8EAF0] p-3">
                  <p className="text-xs font-bold text-[#25243B]">{group.title}</p>
                  <p className="mt-1 text-xs text-[#25243B]/75">
                    {group.skills.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider text-[#E6A83B] uppercase">
              Projects
            </h4>
            <div className="mt-3 space-y-3">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <p className="text-sm font-bold">{project.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#25243B]/80">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider text-[#E6A83B] uppercase">
              Certifications &amp; Achievements
            </h4>
            <ul className="mt-3 space-y-1.5 text-xs text-[#25243B]/80">
              {CERTIFICATIONS_AND_ACHIEVEMENTS.map((cert) => (
                <li key={cert.id}>
                  <span className="font-semibold text-[#25243B]">{cert.title}:</span>{' '}
                  {cert.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
