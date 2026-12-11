import { Award, Code, Laptop } from 'lucide-react';
import { CERTIFICATIONS_AND_ACHIEVEMENTS } from '../data/portfolio';

const CERT_ICONS = [Award, Laptop, Code];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-white py-20 sm:py-24 border-b border-[#E8EAF0]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#E6A83B] uppercase">
            Credentials &amp; Milestones
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25243B] sm:text-4xl [text-wrap:balance]">
            Certifications &amp; Achievements
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATIONS_AND_ACHIEVEMENTS.map((item, idx) => {
            const Icon = CERT_ICONS[idx] ?? Award;
            return (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-[#E8EAF0] bg-[#F6F7FA]/60 p-6 transition-colors duration-200 hover:border-[#25243B]/25 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#25243B] text-[#E6A83B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-medium text-[#25243B]/45 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#25243B]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#25243B]/85">
                  {item.detail}
                </p>

                {item.note && (
                  <p className="mt-3 text-xs leading-relaxed text-[#25243B]/60">
                    {item.note}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
