import { motion } from 'framer-motion';
import { Code2, Database, Server } from 'lucide-react';
import { skills, techStack } from '../data/portfolio';

const groups = [
  { key: 'frontend' as const, title: 'Frontend', icon: Code2, color: 'text-cyan' },
  { key: 'backend' as const, title: 'Backend', icon: Server, color: 'text-violet' },
  { key: 'tools' as const, title: 'Tools & Data', icon: Database, color: 'text-rose' },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-snow/90">{name}</span>
        <span className="font-mono text-xs text-mist">{level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-ink-border/80">
        <motion.div
          className="skill-bar-fill h-full rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative border-y border-ink-border/60 bg-ink-soft/40 py-24 md:py-28">
      <div className="pointer-events-none absolute inset-0 mesh-bg opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <p className="mb-2 font-mono text-sm text-cyan">02 — Skills</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tech I work with <span className="gradient-text">daily</span>
          </h2>
          <p className="mt-3 max-w-2xl text-mist">
            Four years deep in the JavaScript and Python ecosystems — comfortable across the stack from pixel-perfect UIs to resilient APIs.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {groups.map((group, gi) => {
            const Icon = group.icon;
            const list = skills[group.key];
            return (
              <motion.div
                key={group.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: gi * 0.08 }}
                className="gradient-border rounded-2xl bg-ink-card p-6"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl border border-ink-border bg-ink-soft ${group.color}`}>
                    <Icon size={18} />
                  </span>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>
                <div className="space-y-4">
                  {list.map((skill, si) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={si * 0.05} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-10"
        >
          <p className="mb-4 text-center text-sm font-medium text-mist">Core stack & familiar tools</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-ink-border bg-ink-card px-3.5 py-1.5 text-sm text-snow/85 transition hover:border-cyan/35 hover:text-cyan"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
