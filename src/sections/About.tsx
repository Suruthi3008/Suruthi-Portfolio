import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { profile } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="section-wrap">
      <SectionHeading eyebrow="01 / About Me" title="More Than Just Writing Code." />

      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed text-slate-300">{profile.about}</p>
          <p className="mt-6 leading-relaxed text-slate-400">{profile.summary}</p>
        </Reveal>

        <Reveal delay={0.1} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {profile.specs.map((spec) => (
            <div key={spec.label} className="glass rounded-2xl p-5 transition-colors hover:border-accent/50">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500">{spec.label}</p>
              <p className="mt-2 font-semibold text-white">{spec.value}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
