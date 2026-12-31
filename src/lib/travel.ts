const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Scrolls to a section at train speed, then moves focus to its heading.
 * Any wheel, touch or key press hands control straight back to the guest.
 */
export function travelTo(id: string, duration = 1800) {
  const section = document.getElementById(id);
  if (!section) return;

  const from = window.scrollY;
  const to = section.getBoundingClientRect().top + from;
  const arrive = () =>
    section.querySelector<HTMLElement>("[data-arrival-focus]")?.focus({ preventScroll: true });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, to);
    arrive();
    return;
  }

  const interrupts = ["wheel", "touchstart", "keydown"] as const;
  let cancelled = false;
  const cancel = () => {
    cancelled = true;
  };
  interrupts.forEach((name) =>
    window.addEventListener(name, cancel, { passive: true, once: true }),
  );
  const cleanUp = () => interrupts.forEach((name) => window.removeEventListener(name, cancel));

  let startedAt = 0;
  const step = (now: number) => {
    if (cancelled) return cleanUp();
    startedAt ||= now;
    const t = Math.min(1, (now - startedAt) / duration);
    window.scrollTo(0, from + (to - from) * ease(t));
    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      cleanUp();
      arrive();
    }
  };
  requestAnimationFrame(step);
}
