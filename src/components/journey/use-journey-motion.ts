import { useEffect, useRef } from "react";

const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** Must match the spacing used to place each StationStop. */
const stationGap = () => Math.max(1400, window.innerWidth * 1.5);

/**
 * Turns page scroll into distance along the railway. While a section fills the screen the
 * train stands at its station; the scroll between sections carries it to the next one.
 */
export function useJourneyMotion(onStation: (index: number) => void) {
  const ref = useRef<HTMLDivElement>(null);
  const callback = useRef(onStation);
  useEffect(() => {
    callback.current = onStation;
  });

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layers = [...root.querySelectorAll<HTMLElement | SVGElement>("[data-rate]")];
    const sections = [...document.querySelectorAll<HTMLElement>("[data-station]")];

    let stops: { start: number; end: number }[] = [];
    let tileWidths: number[] = [];
    let shown = -1;
    let current = 0;
    let frame = 0;

    const measure = () => {
      const vh = window.innerHeight;
      stops = sections
        .filter((section) => section.offsetHeight > 0)
        .map((section) => {
          const start = section.getBoundingClientRect().top + window.scrollY;
          return { start, end: Math.max(start, start + section.offsetHeight - vh) };
        });
      tileWidths = layers.map((layer) => {
        const tiles = Number(layer.dataset["tiles"] ?? 0);
        return tiles ? layer.getBoundingClientRect().width / tiles : 0;
      });
    };

    const progressAt = (y: number) => {
      for (let i = 0; i < stops.length; i++) {
        const stop = stops[i];
        const next = stops[i + 1];
        if (!stop || !next || y <= stop.end) return i;
        if (y < next.start) return i + (y - stop.end) / (next.start - stop.end);
      }
      return 0;
    };

    const render = () => {
      const progress = progressAt(current);
      const whole = Math.floor(progress);
      const eased = whole + smoothstep(progress - whole);
      // With reduced motion the scenery stays put and only the station changes.
      const distance = (reduced.matches ? Math.round(progress) : eased) * stationGap();

      layers.forEach((layer, i) => {
        const tile = tileWidths[i] ?? 0;
        if (tile && reduced.matches) {
          layer.style.transform = "";
          return;
        }
        const moved = distance * Number(layer.dataset["rate"]);
        layer.style.transform = `translate3d(${-(tile ? moved % tile : moved)}px,0,0)`;
      });
      root.style.setProperty("--wheel", reduced.matches ? "0deg" : `${(distance * 3) % 360}deg`);

      const nearest = Math.round(progress);
      if (nearest !== shown) {
        shown = nearest;
        callback.current(nearest);
      }
    };

    const tick = () => {
      const gap = window.scrollY - current;
      current = reduced.matches || Math.abs(gap) < 0.5 ? window.scrollY : current + gap * 0.12;
      render();
      frame = current === window.scrollY ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const remeasure = () => {
      measure();
      render();
      wake();
    };
    remeasure();

    const observer = new ResizeObserver(remeasure);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", remeasure);
    reduced.addEventListener("change", remeasure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", remeasure);
      reduced.removeEventListener("change", remeasure);
    };
  }, []);

  return ref;
}
