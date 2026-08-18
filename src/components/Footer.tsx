import { ArrowUp } from 'lucide-react';
import { profile, socials, navItems } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <a href="#home" className="font-display text-lg font-bold text-white">
              {profile.firstName}
              <span className="text-accent-400">.dev</span>
            </a>
            <p className="mt-2 text-sm text-white/50">{profile.role}</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-white/60 transition-colors hover:text-accent-300">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-2.5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/70 transition-all hover:bg-accent-400/15 hover:text-accent-300"
              >
                <s.icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {profile.name}. Built with React, Three.js & AI.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 transition-colors hover:text-accent-300"
          >
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
