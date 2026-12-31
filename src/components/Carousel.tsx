import { useRef, useState, useEffect, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselProps {
  children: ReactNode;
  /** Tailwind width class for each item, e.g. 'w-[340px]' or 'w-[85%] sm:w-[400px]' */
  itemWidth: string;
  /** Gap between items in px */
  gap?: number;
}

export default function Carousel({ children, itemWidth, gap = 24 }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const updateArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    return () => {
      el.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', updateArrows);
    };
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' });
  };

  /* ---- drag-to-scroll ---- */
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });

  const onPointerDown = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: 0 };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - drag.current.startX;
    drag.current.moved = Math.abs(dx);
    if (drag.current.moved < 6) return;
    // Capture only once a drag starts: capturing on press sends the click to the track, not the card.
    if (!el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
    el.scrollLeft = drag.current.startScroll - dx;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    const el = trackRef.current;
    if (el?.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
  };

  return (
    <div className="relative">
      {/* Track */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="scrollbar-hide flex snap-x snap-mandatory overflow-x-auto pb-4 select-none"
        style={{ gap: `${gap}px`, scrollbarWidth: 'none' }}
      >
        {Array.isArray(children)
          ? children.map((child, i) => (
              <div key={i} className={`snap-start shrink-0 ${itemWidth}`}>
                {child}
              </div>
            ))
          : <div className={`snap-start shrink-0 ${itemWidth}`}>{children}</div>}
      </div>

      {/* Arrows */}
      <button
        onClick={() => scrollBy(-1)}
        disabled={!canLeft}
        aria-label="Scroll left"
        className={`absolute -left-3 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full glass-strong p-2 text-white transition-all hover:bg-white/15 sm:flex ${
          canLeft ? 'opacity-100' : 'opacity-30 pointer-events-none'
        }`}
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={() => scrollBy(1)}
        disabled={!canRight}
        aria-label="Scroll right"
        className={`absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full glass-strong p-2 text-white transition-all hover:bg-white/15 sm:flex ${
          canRight ? 'opacity-100' : 'opacity-30 pointer-events-none'
        }`}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
