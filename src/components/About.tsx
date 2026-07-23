import { motion } from 'framer-motion';
import { CheckCircle2, Coffee, Rocket, Target } from 'lucide-react';
import { profile } from '../data/portfolio';

const traits = [
  { icon: Rocket, title: 'Ship Fast', text: 'From idea to production with pragmatic choices and clean delivery.' },
  { icon: Target, title: 'User Focused', text: 'Interfaces and APIs designed around real workflows, not just demos.' },
  { icon: Coffee, title: 'Collaborative', text: 'Clear communication with designers, PMs, and engineering teams.' },
];

const highlights = [
  '4 years building full-stack web applications',
  'Strong in JavaScript, Python, Node.js & React.js',
  'REST APIs, auth systems, and database design',
  'Responsive UI, accessibility & performance',
  'Git workflows, code reviews & agile delivery',
  'Cloud-ready deployments & basic DevOps',
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <p className="mb-2 font-mono text-sm text-cyan">01 — About</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Crafting code with <span className="gradient-text">purpose</span>
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <div className="space-y-4 text-base leading-relaxed text-mist sm:text-lg">
              {profile.bio.split('\n\n').map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-snow/90">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            {traits.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="gradient-border group rounded-2xl bg-ink-card p-5 transition hover:bg-ink-soft"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-cyan">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-semibold text-snow">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mist">{text}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
