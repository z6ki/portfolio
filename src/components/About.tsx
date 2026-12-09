import { motion } from 'framer-motion';
import { profile, stats } from '@/data/portfolio';
import SectionHeading from '@/components/SectionHeading';

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 pt-12 pb-20 sm:pt-16 sm:pb-28">
      <SectionHeading
        eyebrow="About"
        title={
          <>
            Tech-driven, <span className="text-gradient">impact-focused</span>
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-3 space-y-5 text-lg leading-relaxed text-white/75"
        >
          <p>{profile.bio}</p>
          <p className="text-white/55">{profile.bioSecondary}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-2"
        >
          <div className="glass rounded-3xl p-6">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-accent-300">
              Quick facts
            </h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-3">
                <dt className="text-white/50">University</dt>
                <dd className="font-medium text-white/90">Stirling RAK</dd>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-3">
                <dt className="text-white/50">Degree</dt>
                <dd className="font-medium text-white/90">BSc Software Eng.</dd>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-3">
                <dt className="text-white/50">Languages</dt>
                <dd className="font-medium text-white/90">6 languages</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-white/50">Availability</dt>
                <dd className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open
                </dd>
              </div>
            </dl>
            {profile.resumeUrl !== '#' && (
              <a
                href={profile.resumeUrl}
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Download Resume
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* stats */}
      <div className="mt-20 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group glass relative overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1"
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent-400/10 blur-2xl transition-all group-hover:bg-accent-400/20" />
            <stat.icon className="text-accent-400" size={22} />
            <div className="mt-4 font-display text-3xl font-bold text-white">{stat.value}</div>
            <div className="mt-1 text-sm text-white/50">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
