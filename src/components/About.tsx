import { Compass, GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolio';

const CARD_ICONS = [GraduationCap, MapPin, Compass];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 border-b border-[#E8EAF0]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#E6A83B] uppercase">
              Profile
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25243B] sm:text-4xl [text-wrap:balance]">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-[1.75] text-[#25243B]/80">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-4 lg:col-span-5">
            {ABOUT_CONTENT.infoCards.map((card, index) => {
              const Icon = CARD_ICONS[index] ?? Compass;
              return (
                <div
                  key={card.label}
                  className="flex items-start gap-4 rounded-xl border border-[#E8EAF0] bg-[#F6F7FA] p-5 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25243B] text-[#E6A83B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wide text-[#25243B]/60">
                      {card.label}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[#25243B]">
                      {card.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
