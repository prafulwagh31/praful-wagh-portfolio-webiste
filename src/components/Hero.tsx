import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { profile, stats } from '../data/portfolio';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden mesh-bg pt-28 pb-16 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-60" />
      <div className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-violet-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-center md:gap-10 md:px-8">
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 md:order-1">
          <motion.div variants={item} className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-soft/80 px-3.5 py-1.5 text-xs font-medium text-mist backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.p variants={item} className="mb-3 font-mono text-sm text-cyan">
            &lt;hello world /&gt;
          </motion.p>

          <motion.h1 variants={item} className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I'm{' '}
            <span className="gradient-text">{profile.name.split(' ')[0]}</span>
            <br />
            <span className="text-snow/95">{profile.title}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-lg text-base leading-relaxed text-mist sm:text-lg">
            {profile.tagline}. Specialized in{' '}
            <span className="text-snow/90">JavaScript</span>,{' '}
            <span className="text-snow/90">Python</span>,{' '}
            <span className="text-snow/90">Node.js</span> &{' '}
            <span className="text-snow/90">React.js</span> with {profile.experience.toLowerCase()} building production apps.
          </motion.p>

          <motion.div variants={item} className="mt-4 flex flex-wrap items-center gap-3 text-sm text-mist">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-cyan" />
              {profile.location}
            </span>
            <span className="h-1 w-1 rounded-full bg-ink-border" />
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={14} className="text-violet" />
              {profile.experience} Experience
            </span>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-cyan-500/25 transition hover:opacity-90"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-ink-soft/80 px-6 py-3 text-sm font-semibold text-snow transition hover:border-cyan/40 hover:bg-ink-card"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            {[
              { href: profile.socials.github, icon: Github, label: 'GitHub' },
              { href: profile.socials.linkedin, icon: Linkedin, label: 'LinkedIn' },
              { href: profile.socials.email, icon: Mail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink-border bg-ink-soft text-mist transition hover:border-cyan/40 hover:text-cyan"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="order-1 md:order-2"
        >
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-violet-500/15 to-rose-500/10 blur-2xl" />
            <div className="gradient-border relative overflow-hidden rounded-3xl bg-ink-card glow-cyan">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src="/images/hero-bg.jpg"
                  alt="Developer workspace"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-ink-card/40 to-transparent" />
              </div>

              <div className="relative -mt-16 space-y-4 p-6 pt-0">
                <div className="rounded-2xl border border-ink-border/80 bg-ink/90 p-4 backdrop-blur-md">
                  <div className="mb-3 flex items-center gap-2 border-b border-ink-border pb-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 font-mono text-[11px] text-mist">stack.config.js</span>
                  </div>
                  <pre className="font-mono text-[12px] leading-relaxed text-mist sm:text-[13px]">
                    <code>
                      <span className="text-violet">const</span>{' '}
                      <span className="text-cyan">developer</span> = {'{'}
                      {'\n'}{'  '}name: <span className="text-amber">'{profile.name}'</span>,
                      {'\n'}{'  '}role: <span className="text-amber">'{profile.title}'</span>,
                      {'\n'}{'  '}exp: <span className="text-emerald">{profile.experience}</span>,
                      {'\n'}{'  '}stack: [<span className="text-amber">'JS'</span>, <span className="text-amber">'Python'</span>, <span className="text-amber">'Node'</span>, <span className="text-amber">'React'</span>],
                      {'\n'}{'  '}status: <span className="text-emerald">'ready_to_build'</span>
                      {'\n'}{'}'};
                    </code>
                  </pre>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-ink-border bg-ink-soft/80 px-3 py-3 text-center"
                    >
                      <div className="text-lg font-bold text-snow sm:text-xl">{s.value}</div>
                      <div className="mt-0.5 text-[10px] leading-tight text-mist sm:text-[11px]">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist transition hover:text-cyan md:flex"
      >
        <span className="text-xs font-medium tracking-wide">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
