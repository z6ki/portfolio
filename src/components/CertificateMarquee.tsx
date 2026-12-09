import { certifications } from '@/data/portfolio';

// Auto-scrolling strip of every certificate. Hover pauses it; users who ask
// for reduced motion get a static, horizontally scrollable row instead.
export default function CertificateMarquee() {
  const items = certifications.filter((c) => c.certificateImage);
  const track = [...items, ...items];

  return (
    <section id="certificates" aria-label="Certificates" className="relative py-8 border-y border-white/5 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent-400">Certificates</p>
        <p className="text-white/60 mt-2 text-sm">Completed courses and certifications. Click any card to open the certificate.</p>
      </div>
      <div className="group relative flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max gap-5 px-5 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {track.map((c, i) => (
            <li key={`${c.title}-${i}`} aria-hidden={i >= items.length || undefined} className="shrink-0">
              <a
                href={c.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={i >= items.length ? -1 : 0}
                className="block w-64 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-accent-400/50 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400"
              >
                <img
                  src={c.certificateImage}
                  alt={`${c.title} certificate`}
                  loading="lazy"
                  className="h-40 w-full rounded-md object-cover object-top bg-white/5"
                />
                <p className="mt-3 text-sm font-semibold leading-snug text-white line-clamp-2">{c.title}</p>
                <p className="mt-1 text-xs text-white/50">{c.issuer} · {c.date}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
