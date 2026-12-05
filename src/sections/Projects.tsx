import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Github, ExternalLink } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { projectFilters, projects } from '../data/portfolio';
import type { ProjectItem } from '../data/portfolio';

type Filter = (typeof projectFilters)[number];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.domain === filter)),
    [filter],
  );

  return (
    <section id="projects" className="section-wrap">
      <SectionHeading
        eyebrow="04 / Selected Work"
        title="Turning Ideas Into Working Products."
        description="Filter by domain and expand a card for details."
      />

      {/* Domain filter tabs (Figma: "Tablist - Filter projects by domain") */}
      <div role="tablist" aria-label="Filter projects by domain" className="mb-10 flex flex-wrap gap-2">
        {projectFilters.map((option) => {
          const selected = filter === option;
          return (
            <button
              key={option}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => {
                setFilter(option);
                setExpandedId(null);
              }}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                selected
                  ? 'border-accent bg-accent text-ink'
                  : 'border-line text-slate-400 hover:border-accent/50 hover:text-white'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard
                project={project}
                expanded={expandedId === project.id}
                onToggle={() => setExpandedId((id) => (id === project.id ? null : project.id))}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && <p className="mt-8 text-slate-500">No projects in this category yet.</p>}
    </section>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  expanded: boolean;
  onToggle: () => void;
}

function ProjectCard({ project, expanded, onToggle }: ProjectCardProps) {
  const panelId = `${project.id}-details`;

  return (
    <Reveal>
      <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow">
        {/* Visual preview. Replace with the exported Figma frame in public/images when available. */}
        <div className="relative h-44 overflow-hidden bg-gradient-to-br from-accent/25 via-panel to-accent2/25">
          <div className="absolute inset-0 flex items-center justify-center font-mono text-5xl font-bold text-white/10">
            {project.domain === 'AI & ML' ? 'AI' : 'FS'}
          </div>
          <span className="absolute left-4 top-4 rounded-full border border-line bg-ink/70 px-3 py-1 text-xs text-accent">
            {project.domain}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold leading-snug text-white">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.summary}</p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-md border border-line bg-ink/60 px-2.5 py-1 font-mono text-xs text-slate-300">
                {t}
              </li>
            ))}
          </ul>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={panelId}
                key="details"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-slate-400">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={expanded}
              aria-controls={panelId}
              className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-slate-200 transition-colors hover:border-accent/60 hover:text-accent"
            >
              {expanded ? 'Hide details' : 'View details'}
              <ChevronDown size={16} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>

            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 hover:text-white">
                <Github size={16} aria-hidden="true" /> Source
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 hover:text-white">
                <ExternalLink size={16} aria-hidden="true" /> Live demo
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
