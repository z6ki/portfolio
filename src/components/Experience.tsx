import { motion } from 'framer-motion';
import { experience } from '@/data/portfolio';
import SectionHeading from '@/components/SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-5xl px-6 pt-10 pb-20 sm:pt-14 sm:pb-24">
      <SectionHeading
        eyebrow="Journey"
        title={
          <>
            Where I've <span className="text-gradient">made impact</span>
          </>
        }
      />

      <div className="relative">
        {/* timeline line */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-accent-400/60 via-white/10 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <motion.div
              key={job.role + job.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative flex flex-col gap-4 sm:flex-row sm:items-start ${
                i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
              }`}
            >
              {/* node */}
              <div className="absolute left-4 top-2 z-10 -translate-x-1/2 sm:left-1/2">
                <span className="flex h-3 w-3 rounded-full bg-accent-400 ring-4 ring-ink-950" />
                {job.current && (
                  <span className="absolute -inset-1.5 animate-ping rounded-full bg-accent-400/40" />
                )}
              </div>

              {/* spacer for desktop alternating layout */}
              <div className="hidden sm:block sm:w-1/2" />

              <div className="ml-10 sm:ml-0 sm:w-1/2 sm:px-8">
                <div className="glass rounded-2xl p-6 transition-all hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-accent-300">
                      {job.period}
                    </span>
                    {job.current && (
                      <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-400 ring-1 ring-emerald-400/20">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">{job.role}</h3>
                  <p className="text-sm font-medium text-white/70">{job.company}</p>
                  <p className="mt-3 text-sm text-white/55">{job.description}</p>
                  <ul className="mt-4 space-y-2">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5 text-sm text-white/70">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-400" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
