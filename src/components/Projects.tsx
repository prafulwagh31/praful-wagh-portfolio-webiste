import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, LayoutGrid, Layers } from 'lucide-react';
import { projects } from '../data/portfolio';

const accentMap: Record<string, string> = {
  cyan: 'from-cyan-500 to-cyan-400',
  violet: 'from-violet-500 to-violet-400',
  emerald: 'from-emerald-500 to-emerald-400',
  amber: 'from-amber-500 to-amber-400',
  rose: 'from-rose-500 to-rose-400',
};

const iconMap: Record<string, typeof LayoutGrid> = {
  cyan: LayoutGrid,
  violet: Layers,
  emerald: LayoutGrid,
  amber: Layers,
  rose: LayoutGrid,
};

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const filtered = filter === 'featured' ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="projects" className="relative border-y border-ink-border/60 bg-ink-soft/40 py-24 md:py-28">
      <div className="pointer-events-none absolute inset-0 mesh-bg opacity-30" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="mb-2 font-mono text-sm text-cyan">04 — Projects</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Selected <span className="gradient-text">work</span>
            </h2>
            <p className="mt-3 max-w-xl text-mist">
              A mix of full-stack products, tools, and experiments — React frontends paired with Node.js and Python backends.
            </p>
          </div>

          <div className="flex rounded-full border border-ink-border bg-ink-card p-1">
            {(['all', 'featured'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                  filter === f ? 'text-ink' : 'text-mist hover:text-snow'
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              const Icon = iconMap[project.accent] || LayoutGrid;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group gradient-border flex flex-col overflow-hidden rounded-2xl bg-ink-card transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/5"
                >
                  <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-85"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
                        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accentMap[project.accent]} text-ink shadow-lg`}>
                          <Icon size={26} />
                        </div>
                        <span className="font-mono text-xs text-mist">{project.subtitle}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-transparent to-transparent opacity-80" />
                    {project.featured && (
                      <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-ink/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan backdrop-blur">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-mist">{project.subtitle}</p>
                    <h3 className="mt-1 text-lg font-semibold text-snow group-hover:text-cyan transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{project.description}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-ink-border bg-ink-soft px-2 py-0.5 font-mono text-[11px] text-snow/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-ink-border pt-4">
                      <a
                        href={project.links.live}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan transition hover:opacity-80"
                      >
                        <ExternalLink size={14} /> Live
                      </a>
                      <a
                        href={project.links.github}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-mist transition hover:text-snow"
                      >
                        <Github size={14} /> Code
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
