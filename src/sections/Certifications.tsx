import { Award } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { certifications } from '../data/portfolio';

export default function Certifications() {
  return (
    <section id="certifications" className="section-wrap">
      <SectionHeading eyebrow="06 / Certifications" title="Continuous Learning." />

      <div className="grid gap-6 sm:grid-cols-2">
        {certifications.map((cert, index) => (
          <Reveal key={cert.name} delay={index * 0.1}>
            <article className="glass h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-xl bg-accent/10 p-3 text-accent">
                  <Award size={22} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-slate-500">CERT {String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold text-white">{cert.name}</h3>
              <p className="mt-1 text-slate-400">{cert.issuer}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
