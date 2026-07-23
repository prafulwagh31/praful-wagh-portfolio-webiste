import { motion } from 'framer-motion';
import { Layers, Layout, Server, Zap } from 'lucide-react';
import { services } from '../data/portfolio';

const icons = {
  layout: Layout,
  server: Server,
  layers: Layers,
  zap: Zap,
} as const;

export default function Services() {
  return (
    <section className="relative py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-2 font-mono text-sm text-cyan">05 — Services</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How I can <span className="gradient-text">help</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-mist">
            Whether you need a polished frontend, a solid API, or a complete product — I cover the full stack.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[service.icon as keyof typeof icons] || Layers;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="gradient-border group rounded-2xl bg-ink-card p-6 transition hover:-translate-y-1"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/15 to-violet-500/20 text-cyan transition group-hover:from-cyan-500/25 group-hover:to-violet-500/30">
                  <Icon size={22} />
                </div>
                <h3 className="text-base font-semibold text-snow">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
