import { CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { education } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="section-wrap">
      <SectionHeading eyebrow="05 / Education" title="Academic Foundation." />

      <Reveal>
        <article className="glass flex flex-col gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="w-fit rounded-xl bg-accent/10 p-4 text-accent">
            <GraduationCap size={28} aria-hidden="true" />
          </span>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-white">{education.degree}</h3>
            <p className="mt-1 text-slate-300">{education.institution}</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={14} aria-hidden="true" /> {education.period}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} aria-hidden="true" /> {education.location}
              </span>
            </div>
          </div>
          <div className="rounded-xl border border-accent/40 px-5 py-3 text-center">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500">CGPA</p>
            <p className="text-2xl font-bold text-accent">{education.cgpa}</p>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
