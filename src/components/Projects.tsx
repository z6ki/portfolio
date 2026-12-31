import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText, Github, X } from 'lucide-react';
import { projects, type Project } from '@/data/portfolio';
import SectionHeading from '@/components/SectionHeading';
import Carousel from '@/components/Carousel';

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="work" className="relative mx-auto max-w-7xl px-6 pt-10 pb-20 sm:pt-14 sm:pb-24">
      <SectionHeading
        eyebrow="Selected Work"
        title={
          <>
            Projects I'm <span className="text-gradient">proud of</span>
          </>
        }
        subtitle="A selection of products and experiments spanning web, automation, AI apps, game development, and mobile engineering."
      />

      <Carousel itemWidth="w-[85%] sm:w-[360px] lg:w-[380px]">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} onOpen={() => setSelected(p)} />
        ))}
      </Carousel>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      onClick={onOpen}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl glass text-left transition-all hover:-translate-y-1.5 hover:glow"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
        <div className={`absolute inset-0 bg-gradient-to-tr ${project.accent} opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-60`} />
        <span className="absolute top-4 right-4 rounded-full bg-ink-950/70 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
          <ArrowUpRight className="shrink-0 text-white/40 transition-all group-hover:text-accent-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={18} />
        </div>
        <p className="mt-2 text-sm text-white/60">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((t) => (
            <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-white/70 ring-1 ring-white/5">
              {t}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-white/50">+{project.tags.length - 3}</span>
          )}
        </div>
      </div>
    </motion.button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
    >
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl glass-strong max-h-[90vh] overflow-y-auto"
      >
        <div className="relative aspect-[16/9] overflow-hidden">
          <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
          <div className={`absolute inset-0 bg-gradient-to-tr ${project.accent} opacity-30 mix-blend-overlay`} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl bg-ink-950/60 text-white backdrop-blur transition-colors hover:bg-ink-950/90"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 text-xs text-white/50">
            <span className="rounded-full bg-white/5 px-3 py-1">{project.year}</span>
          </div>
          <h3 className="mt-4 font-display text-3xl font-bold text-white">{project.title}</h3>
          <p className="mt-4 leading-relaxed text-white/75">{project.longDescription}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-lg bg-accent-400/10 px-3 py-1.5 text-xs font-medium text-accent-200 ring-1 ring-accent-400/20">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-400 to-accent-600 px-5 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-105"
              >
                Visit site <ArrowUpRight size={15} />
              </a>
            )}
            {project.paperUrl && (
              <a
                href={project.paperUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <FileText size={15} /> Read the paper
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Github size={15} /> Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
