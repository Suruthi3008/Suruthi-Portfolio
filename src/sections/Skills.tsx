import { Box, Code2, Cpu, Database, GitBranch, Layers, Server } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { skillGroups } from '../data/portfolio';

// Icon per category, keyed by the category label used in portfolio.ts.
const icons: Record<string, LucideIcon> = {
  Programming: Code2,
  Frontend: Layers,
  Backend: Server,
  Database: Database,
  'ORM & Tools': GitBranch,
  'Engineering Concepts': Cpu,
  DevOps: Box,
};

export default function Skills() {
  return (
    <section id="skills" className="section-wrap">
      <SectionHeading
        eyebrow="02 / Technology"
        title="Tools I Use To Build Reliable Software."
        description="Languages, frameworks, databases, and engineering practices I use day to day."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.category] ?? Code2;
          return (
            <Reveal key={group.category} delay={index * 0.05}>
              <article className="glass h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow">
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-accent/10 p-2 text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold text-white">{group.category}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li key={skill} className="rounded-lg border border-line bg-ink/60 px-3 py-1.5 text-xs text-slate-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
