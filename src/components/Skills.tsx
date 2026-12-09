import { motion } from 'framer-motion';
import { useState } from 'react';
import { skills, type Skill } from '@/data/portfolio';
import SectionHeading from '@/components/SectionHeading';

const categories = [
  { key: 'all', label: 'All' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'tools', label: 'Tools' },
] as const;

export default function Skills() {
  const [filter, setFilter] = useState<string>('all');
  const filtered = filter === 'all' ? skills : skills.filter((s) => s.category === filter);

  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 pt-10 pb-20 sm:pt-14 sm:pb-24">
      <SectionHeading
        eyebrow="Toolkit"
        title={
          <>
            Technologies I <span className="text-gradient">build with</span>
          </>
        }
        subtitle="A curated stack honed across 40+ shipped projects — from immersive 3D interfaces to resilient backends."
      />

      {/* filters */}
      <div className="mb-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
              filter === c.key
                ? 'bg-gradient-to-r from-accent-400 to-accent-600 text-ink-950'
                : 'glass text-white/60 hover:text-white'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </section>
  );
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group glass relative overflow-hidden rounded-2xl p-5"
    >
      <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-accent-400/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-400/15 to-accent-600/10 ring-1 ring-accent-400/20">
          <skill.icon className="text-accent-300" size={20} />
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-white/90">{skill.name}</h3>
          <p className="text-xs uppercase tracking-wider text-white/40">{skill.category}</p>
        </div>
        <span className="font-display text-sm font-semibold text-accent-300">{skill.level}%</span>
      </div>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: index * 0.05, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-600"
        />
      </div>
    </motion.div>
  );
}
