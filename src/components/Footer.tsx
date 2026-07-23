import { Code2, Heart } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-border bg-ink-soft/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row md:px-8">
        <a href="#home" className="flex items-center gap-2 text-sm font-semibold text-snow">
          <Code2 size={16} className="text-cyan" />
          Praful<span className="text-cyan">.</span>dev
        </a>

        <p className="flex items-center gap-1.5 text-sm text-mist">
          © {year} {profile.name}. All rights reserved
        </p>
        {/* <p className="flex items-center gap-1.5 text-sm text-mist">
          © {year} {profile.name}. Built with
          <Heart size={12} className="text-rose fill-rose" />
          React & Tailwind
        </p> */}

        {/* <p className="font-mono text-xs text-mist/70">Full Stack · JS · Python · Node · React</p> */}
      </div>
    </footer>
  );
}
