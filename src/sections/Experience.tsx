import { Briefcase, MapPin, CalendarDays } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section-wrap">
      <SectionHeading eyebrow="03 / Experience" title="Building Experience Through Engineering." />

      <ol className="relative space-y-8 border-l border-line pl-8">
        {experience.map((job, index) => (
          <Reveal key={job.company} delay={index * 0.1}>
            <li className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[41px] top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-ink"
              />
              <article className="glass rounded-2xl p-6 transition-colors hover:border-accent/50 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="flex items-center gap-2 text-xl font-semibold text-white">
                      <Briefcase size={18} className="text-accent" aria-hidden="true" />
                      {job.role}
                    </h3>
                    <p className="mt-1 text-slate-300">{job.company}</p>
                  </div>
                  <div className="flex flex-col gap-1 text-sm text-slate-500 sm:items-end">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays size={14} aria-hidden="true" /> {job.period}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={14} aria-hidden="true" /> {job.location}
                    </span>
                  </div>
                </div>
                <ul className="mt-6 space-y-3">
                  {job.highlights.map((point) => (
                    <li key={point} className="flex gap-3 text-slate-400">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
