import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, MapPin } from 'lucide-react';
import { profile, socials } from '@/data/portfolio';
import ErrorBoundary from '@/components/ErrorBoundary';

const Scene3D = lazy(() => import('@/components/Scene3D'));

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      {/* 3D background */}
      <div className="absolute inset-0">
        <ErrorBoundary fallback={<div className="absolute inset-0 bg-gradient-to-b from-ink-900 to-ink-950" />}>
          <Suspense fallback={<div className="absolute inset-0 bg-gradient-to-b from-ink-900 to-ink-950" />}>
            <Scene3D />
          </Suspense>
        </ErrorBoundary>
      </div>

      {/* gradient overlays */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,6,10,0.6)_70%)]" />

      {/* content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-28 pb-20">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-accent-200"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {profile.available ? 'Available for new projects' : 'Currently booked'}
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
        >
          <span className="block text-white/95">{profile.firstName}</span>
          <span className="block text-gradient">{profile.lastName}</span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-xl text-lg text-white/70 sm:text-xl"
        >
          {profile.role}. <span className="text-white/90">{profile.tagline}</span>
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-accent-400 to-accent-600 px-6 py-3.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-105"
          >
            View My Work
            <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-2xl glass px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Sparkles size={16} className="text-accent-400" />
            Get in touch
          </a>
        </motion.div>

        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-12 flex flex-wrap items-center gap-6 text-sm text-white/50"
        >
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} className="text-accent-400" />
            {profile.location}
          </span>
          <div className="h-4 w-px bg-white/15" />
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg glass text-white/70 transition-all hover:text-accent-300 hover:scale-110"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-accent-400"
          />
        </div>
      </motion.div>
    </section>
  );
}
