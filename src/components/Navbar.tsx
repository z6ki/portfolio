import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navItems, profile } from '@/data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = navItems.map((n) => document.querySelector(n.href));
      const cur = sections.findIndex((s) => {
        if (!s) return false;
        const rect = s.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (cur !== -1) setActive(navItems[cur].href);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div
            className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
              scrolled ? 'glass-strong glow' : 'bg-transparent'
            }`}
          >
            <a href="#home" className="group flex items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 font-display text-base font-bold text-ink-950">
                MZ
                <span className="absolute -inset-0.5 rounded-xl bg-accent-400/40 blur-md transition-opacity group-hover:opacity-100 opacity-0" />
              </span>
              <span className="hidden sm:block font-display text-sm font-semibold tracking-wide text-white/90">
                {profile.firstName}<span className="text-accent-400">.dev</span>
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                    active === item.href ? 'text-white' : 'text-white/55 hover:text-white/90'
                  }`}
                >
                  {item.label}
                  {active === item.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-lg bg-white/5 ring-1 ring-accent-400/30"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-accent-400 to-accent-600 px-4 py-2 text-sm font-semibold text-ink-950 transition-transform hover:scale-105"
              >
                Let's Talk <ArrowUpRight size={15} />
              </a>
              <button
                onClick={() => setOpen(true)}
                className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl glass text-white"
                aria-label="Open menu"
              >
                <Menu size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="absolute right-0 top-0 h-full w-72 glass-strong p-6"
            >
              <div className="flex justify-end">
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active === item.href ? 'bg-accent-400/10 text-accent-300' : 'text-white/70 hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-accent-400 to-accent-600 px-4 py-3 text-sm font-semibold text-ink-950"
                >
                  Let's Talk <ArrowUpRight size={15} />
                </a>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
