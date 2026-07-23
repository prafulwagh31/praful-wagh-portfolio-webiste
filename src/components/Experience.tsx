import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experiences } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <p className="mb-2 font-mono text-sm text-cyan">03 — Experience</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Where I've <span className="gradient-text">grown</span>
          </h2>
          <p className="mt-3 max-w-2xl text-mist">
            A four-year journey from junior web developer to full-stack engineer shipping real products.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/50 via-violet-500/40 to-transparent md:left-1/2 md:-translate-x-px" />

          <div className="space-y-10 md:space-y-14">
            {experiences.map((exp, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={exp.company + exp.period}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="relative grid md:grid-cols-2 md:gap-10"
                >
                  <div
                    className={`absolute left-4 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-cyan/40 bg-ink-card text-cyan md:left-1/2 ${
                      ''
                    }`}
                  >
                    <Briefcase size={14} />
                  </div>

                  <div className={`${left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'} pl-14 md:pl-0`}>
                    <div className={`gradient-border rounded-2xl bg-ink-card p-6 ${left ? 'md:ml-auto' : ''} max-w-xl`}>
                      <div className={`flex flex-wrap items-center gap-2 ${left ? 'md:justify-end' : ''}`}>
                        <span className="rounded-full bg-cyan/10 px-2.5 py-0.5 font-mono text-xs text-cyan">
                          {exp.period}
                        </span>
                        <span className="rounded-full border border-ink-border px-2.5 py-0.5 text-xs text-mist">
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="mt-3 text-xl font-semibold text-snow">{exp.role}</h3>
                      <p className="mt-0.5 text-sm font-medium text-violet">{exp.company}</p>
                      <p className="mt-3 text-sm leading-relaxed text-mist">{exp.description}</p>
                      <div className={`mt-4 flex flex-wrap gap-2 ${left ? 'md:justify-end' : ''}`}>
                        {exp.highlights.map((h) => (
                          <span
                            key={h}
                            className="rounded-lg border border-ink-border bg-ink-soft px-2.5 py-1 text-xs text-snow/80"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* spacer for alternating layout */}
                  <div className={`hidden md:block ${left ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'}`} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
