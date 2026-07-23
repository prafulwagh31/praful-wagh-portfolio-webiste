import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Send, Twitter } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulated send — works fully client-side for demo
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: '', email: '', message: '' });
    }, 900);
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-ink-border/60 py-24 md:py-28">
      <div className="pointer-events-none absolute inset-0 mesh-bg" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <p className="mb-2 font-mono text-sm text-cyan">06 — Contact</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Let's build something <span className="gradient-text">great</span>
          </h2>
          <p className="mt-3 max-w-xl text-mist">
            Have a project in mind or a role that fits? Drop a message — I usually reply within 24 hours.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-2"
          >
            <a
              href={profile.socials.email}
              className="gradient-border flex items-start gap-4 rounded-2xl bg-ink-card p-5 transition hover:bg-ink-soft"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                <Mail size={20} />
              </span>
              <div>
                <p className="text-sm font-medium text-mist">Email</p>
                <p className="mt-0.5 font-medium text-snow">{profile.email}</p>
              </div>
            </a>

            <div className="gradient-border flex items-start gap-4 rounded-2xl bg-ink-card p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/10 text-violet">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-sm font-medium text-mist">Location</p>
                <p className="mt-0.5 font-medium text-snow">{profile.location}</p>
                <p className="mt-1 text-sm text-emerald">{profile.availability}</p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              {[
                { href: profile.socials.github, icon: Github, label: 'GitHub' },
                { href: profile.socials.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: profile.socials.twitter, icon: Twitter, label: 'Twitter' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-border bg-ink-card text-mist transition hover:border-cyan/40 hover:text-cyan"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-3"
          >
            <div className="gradient-border rounded-2xl bg-ink-card p-6 sm:p-8">
              {sent ? (
                <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald/15 text-emerald">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="text-xl font-semibold text-snow">Message sent!</h3>
                  <p className="mt-2 max-w-sm text-sm text-mist">
                    Thanks for reaching out. I'll get back to you as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm font-medium text-cyan hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-mist">Name</span>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-ink-border bg-ink-soft px-4 py-3 text-sm text-snow outline-none transition placeholder:text-mist/50 focus:border-cyan/50 focus:ring-2 focus:ring-cyan/20"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-mist">Email</span>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        placeholder="you@email.com"
                        className="w-full rounded-xl border border-ink-border bg-ink-soft px-4 py-3 text-sm text-snow outline-none transition placeholder:text-mist/50 focus:border-cyan/50 focus:ring-2 focus:ring-cyan/20"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-mist">Message</span>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full resize-none rounded-xl border border-ink-border bg-ink-soft px-4 py-3 text-sm text-snow outline-none transition placeholder:text-mist/50 focus:border-cyan/50 focus:ring-2 focus:ring-cyan/20"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-cyan-500/20 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
