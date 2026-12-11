import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="bg-[#F6F7FA] py-20 sm:py-24 border-b border-[#E8EAF0]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#E6A83B] uppercase">
            Academic Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25243B] sm:text-4xl [text-wrap:balance]">
            Education
          </h2>
        </div>

        <div className="relative mt-12 max-w-3xl pl-8 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-3 top-2 bottom-2 w-px bg-[#25243B]/15 sm:left-4"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((item, idx) => (
              <div key={item.id} className="relative">
                <div
                  aria-hidden="true"
                  className={`absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 sm:-left-10 ${
                    item.current
                      ? 'border-[#E6A83B] bg-[#25243B] text-[#E6A83B]'
                      : 'border-[#25243B]/30 bg-white text-[#25243B]'
                  }`}
                >
                  <GraduationCap className="h-3 w-3" />
                </div>

                <article className="rounded-xl border border-[#E8EAF0] bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#25243B]/25">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#25243B]/60">
                    <span className="font-mono font-medium tabular-nums">
                      0{idx + 1}
                    </span>
                    {item.periodOrStatus && (
                      <span className="font-semibold text-[#25243B]">
                        {item.periodOrStatus}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-[#25243B] sm:text-xl">
                    {item.degree}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#25243B]/80">
                    <span>{item.institution}</span>
                    {item.location && (
                      <>
                        <span aria-hidden="true" className="text-[#25243B]/30">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#25243B]/65">
                          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      </>
                    )}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
