import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { RotateCcw, ExternalLink, X, Maximize2 } from 'lucide-react';
import { awards, certifications, type AwardItem, type AwardTier } from '@/data/portfolio';
import SectionHeading from '@/components/SectionHeading';
import Carousel from '@/components/Carousel';

const tierStyles: Record<
  AwardTier,
  { ring: string; glow: string; badge: string; iconBg: string; iconColor: string; label: string; titleColor: string }
> = {
  gold: {
    ring: 'ring-1 ring-yellow-400/40',
    glow: 'group-hover:shadow-[0_0_32px_rgba(251,191,36,0.18)]',
    badge: 'bg-yellow-400/10 text-yellow-300 ring-1 ring-yellow-400/30',
    iconBg: 'bg-gradient-to-br from-yellow-400/20 to-amber-500/10',
    iconColor: 'text-yellow-400',
    label: 'Gold',
    titleColor: 'award-gold',
  },
  silver: {
    ring: 'ring-1 ring-slate-300/30',
    glow: 'group-hover:shadow-[0_0_32px_rgba(203,213,225,0.15)]',
    badge: 'bg-slate-300/10 text-slate-300 ring-1 ring-slate-300/25',
    iconBg: 'bg-gradient-to-br from-slate-300/20 to-slate-400/10',
    iconColor: 'text-slate-300',
    label: 'Silver',
    titleColor: 'award-silver',
  },
  bronze: {
    ring: 'ring-1 ring-orange-700/40',
    glow: 'group-hover:shadow-[0_0_32px_rgba(180,83,9,0.2)]',
    badge: 'bg-orange-800/20 text-orange-300 ring-1 ring-orange-700/30',
    iconBg: 'bg-gradient-to-br from-orange-700/20 to-amber-800/10',
    iconColor: 'text-orange-400',
    label: 'Bronze',
    titleColor: 'award-bronze',
  },
  cert: {
    ring: 'ring-1 ring-accent-400/25',
    glow: 'group-hover:shadow-[0_0_32px_rgba(34,205,255,0.14)]',
    badge: 'bg-accent-400/10 text-accent-300 ring-1 ring-accent-400/25',
    iconBg: 'bg-gradient-to-br from-accent-400/15 to-accent-600/10',
    iconColor: 'text-accent-300',
    label: 'Certified',
    titleColor: 'text-white',
  },
};

/* ── Award card (grid, flip to certificate) ── */
function AwardCard({
  item,
  index,
  onEnlarge,
}: {
  item: AwardItem;
  index: number;
  onEnlarge: (item: AwardItem) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const s = tierStyles[item.tier];
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="flip-scene h-full"
    >
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        className={`flip-card relative h-full min-h-[280px] w-full rounded-2xl ${flipped ? 'flipped' : ''}`}
        style={{ transformStyle: 'preserve-3d' }}
        aria-label={flipped ? `Show ${item.title} details` : `Reveal ${item.title} certificate`}
      >
        <div className={`flip-face absolute inset-0 flex flex-col overflow-hidden rounded-2xl glass p-6 text-left ${s.ring} ${s.glow}`}>
          <div className="flex items-start justify-between gap-3">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${s.iconBg} ring-1 ${s.ring}`}>
              <item.icon className={s.iconColor} size={22} />
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${s.badge}`}>
              {s.label}
            </span>
          </div>
          <h3 className={`mt-4 font-display text-base font-bold leading-snug ${s.titleColor}`}>{item.title}</h3>
          <p className="mt-1 text-xs font-medium text-white/50">{item.issuer}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/65">{item.description}</p>
          <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
            <span className="text-xs text-white/40">{item.date}</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-300"><RotateCcw size={12} /> Flip to view</span>
          </div>
        </div>
        <div className={`flip-face flip-back absolute inset-0 overflow-hidden rounded-2xl glass ${s.ring}`}>
          <img
            src={item.certificateImage}
            alt={`${item.title} certificate`}
            className="h-full w-full cursor-zoom-in object-contain"
            draggable={false}
            onClick={(event) => {
              event.stopPropagation();
              onEnlarge(item);
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
            <p className="font-display text-sm font-semibold text-white">{item.title}</p>
            <span className="rounded-lg bg-white/10 p-2 text-white"><Maximize2 size={14} /></span>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

/* ── Certification flip card (carousel) ── */
function CertFlipCard({
  item,
  index,
  onEnlarge,
}: {
  item: AwardItem;
  index: number;
  onEnlarge: (item: AwardItem) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const s = tierStyles.cert;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      className="flip-scene h-full"
    >
      <button
        onClick={() => setFlipped((f) => !f)}
        className={`flip-card relative h-full min-h-[280px] w-full rounded-2xl ${flipped ? 'flipped' : ''}`}
        style={{ transformStyle: 'preserve-3d' }}
        aria-label={flipped ? 'Show certification details' : 'Reveal certificate'}
      >
        {/* Front face — details */}
        <div
          className={`flip-face absolute inset-0 flex flex-col overflow-hidden rounded-2xl glass p-6 text-left ${s.ring} ${s.glow}`}
        >
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent-400/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <div className="flex items-start justify-between gap-3">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${s.iconBg} ring-1 ${s.ring}`}>
              <item.icon className={s.iconColor} size={22} />
            </div>
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${s.badge}`}>
              {s.label}
            </span>
          </div>

          <h3 className={`mt-4 font-display text-base font-bold leading-snug ${s.titleColor}`}>{item.title}</h3>
          <p className="mt-1 text-xs font-medium text-white/50">{item.issuer}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/65">{item.description}</p>

          <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
            <span className="text-xs text-white/40">{item.date}</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-300">
              <RotateCcw size={12} /> Flip to view
            </span>
          </div>
        </div>

        {/* Back face — certificate image */}
        <div
          className={`flip-face flip-back absolute inset-0 overflow-hidden rounded-2xl glass ${s.ring}`}
        >
          {item.certificateImage ? (
            <img
              src={item.certificateImage}
              alt={`${item.title} certificate`}
              className="h-full w-full cursor-zoom-in object-cover"
              draggable={false}
              onClick={(event) => {
                event.stopPropagation();
                onEnlarge(item);
              }}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-white/30">
              No image
            </div>
          )}
          {/* gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />

          {/* top-left label */}
          <div className="absolute left-4 top-4">
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${s.badge}`}>
              Certificate
            </span>
          </div>

          {/* bottom bar */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
            <div>
              <p className="font-display text-sm font-semibold text-white">{item.title}</p>
              <p className="text-xs text-white/50">{item.date}</p>
            </div>
            <div className="flex items-center gap-2">
              {item.certificateUrl && (
                <a
                  href={item.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="rounded-lg bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                  aria-label="Open certificate"
                >
                  <ExternalLink size={14} />
                </a>
              )}
              {item.certificateImage && (
                <span
                  className="rounded-lg bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                  aria-label="Enlarge certificate"
                >
                  <Maximize2 size={14} />
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-2 text-xs font-medium text-white/80 transition-colors hover:bg-white/20">
                <RotateCcw size={12} /> Back
              </span>
            </div>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export default function AwardsCertifications() {
  const [selectedCertificate, setSelectedCertificate] = useState<AwardItem | null>(null);

  useEffect(() => {
    if (!selectedCertificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCertificate(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCertificate]);

  return (
    <section id="awards" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionHeading
        eyebrow="Recognition"
        title={
          <>
            Awards &amp; <span className="text-gradient">Certifications</span>
          </>
        }
        subtitle="University honours and industry credentials earned through consistent effort and continuous learning."
      />

      {/* Stirling Awards — grid */}
      <div className="mb-14">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px flex-1 max-w-[40px] bg-yellow-400/40" />
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400/80">My Stirling Awards</h3>
          <span className="h-px flex-1 bg-yellow-400/10" />
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((a, i) => (
            <AwardCard key={a.title} item={a} index={i} onEnlarge={setSelectedCertificate} />
          ))}
        </div>
      </div>

      {/* Certifications — flip-card carousel */}
      <div>
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px flex-1 max-w-[40px] bg-accent-400/40" />
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-400/80">
            Certifications <span className="text-white/30">— click to flip</span>
          </h3>
          <span className="h-px flex-1 bg-accent-400/10" />
        </motion.div>

        <Carousel itemWidth="w-[85%] sm:w-[340px] lg:w-[360px]">
          {certifications.map((c, i) => (
            <CertFlipCard key={c.title} item={c} index={i} onEnlarge={setSelectedCertificate} />
          ))}
        </Carousel>

        {certifications.length > 0 && (
          <p className="mt-3 text-center text-xs text-white/35">
            {certifications.length} certification{certifications.length > 1 ? 's' : ''} — drag or use arrows to browse
          </p>
        )}
      </div>

      {selectedCertificate?.certificateImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate preview`}
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="relative flex max-h-[92vh] max-w-5xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedCertificate.certificateImage}
              alt={`${selectedCertificate.title} certificate enlarged`}
              className="max-h-[82vh] max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/15"
            />
            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              className="absolute -right-2 -top-2 rounded-full bg-white p-2 text-ink-950 shadow-lg transition-transform hover:scale-105"
              aria-label="Close certificate preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
