/*
  Hoshivel official portal -- motion helpers.
  Just two things: reveal-on-scroll (fade and rise into view) and a subtle
  starfield parallax. prefers-reduced-motion is the baseline throughout: when it
  is set, everything is shown at once and nothing moves.
*/

const RM_QUERY = "(prefers-reduced-motion: reduce)";

/** Whether reduced motion is currently preferred (SSR-safe: always false on the server). */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(RM_QUERY).matches
  );
}

export interface ScrollRevealOptions {
  /** Visible-ratio threshold for entering the viewport (0-1). */
  threshold?: number;
  /** IntersectionObserver rootMargin (fires earlier or later). */
  rootMargin?: string;
  /** Target selector (defaults to `[data-reveal]`). */
  selector?: string;
}

/**
 * reveal-on-scroll: add `.is-visible` as an element enters the viewport (CSS owns
 * the actual transition).
 * - Elements under the same parent get an increasing `--hv-reveal-i`, which
 *   staggers their entrance.
 * - Reduced motion, or no IntersectionObserver support, shows everything
 *   immediately and creates no observer.
 * @returns cleanup function (stops observing).
 */
export function initScrollReveal(options: ScrollRevealOptions = {}): () => void {
  if (typeof document === "undefined") return () => {};

  const selector = options.selector ?? "[data-reveal]";
  const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
  if (els.length === 0) return () => {};

  // Stagger: record the ordinal of the nth element under the same parent
  const counters = new WeakMap<Element, number>();
  for (const el of els) {
    if (el.style.getPropertyValue("--hv-reveal-i")) continue;
    const parent = el.parentElement ?? document.body;
    const n = counters.get(parent) ?? 0;
    el.style.setProperty("--hv-reveal-i", String(n));
    counters.set(parent, n + 1);
  }

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    for (const el of els) el.classList.add("is-visible");
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      }
    },
    {
      // Keep the bottom margin positive to offset the 18px downward translateY
      // from [data-reveal] (tokens.css --hv-reveal-shift). A negative margin or
      // high ratio threshold leaves in-viewport controls invisible on short
      // viewports (e.g. 1080p at 150% DPI or iPhone SE Safari) until the user
      // scrolls further down.
      threshold: options.threshold ?? 0.01,
      rootMargin: options.rootMargin ?? "0px 0px 24px 0px",
    },
  );
  for (const el of els) io.observe(el);

  // Hash navigation lands directly on a specific entry or section; reveal that
  // section immediately so its primary action is never stuck waiting for a
  // second scroll event.
  const revealEl = (el: HTMLElement | null) => {
    if (!el) return;
    el.classList.add("is-visible", "is-visible-instant");
    io.unobserve(el);
  };
  const revealHashTarget = () => {
    const raw = window.location.hash.slice(1);
    if (!raw) return;
    let id = raw;
    try {
      id = decodeURIComponent(raw);
    } catch {
      // Malformed percent-encoding falls back to matching the literal hash.
    }
    const target = document.getElementById(id);
    if (!target || target.tagName === "MAIN") return;
    const scope = target.closest("section, article") ?? target;
    if (scope.matches(selector)) revealEl(scope as HTMLElement);
    revealEl(target.closest<HTMLElement>(selector));
    for (const el of scope.querySelectorAll<HTMLElement>(selector)) {
      revealEl(el);
    }
  };
  revealHashTarget();
  window.addEventListener("hashchange", revealHashTarget);

  return () => {
    window.removeEventListener("hashchange", revealHashTarget);
    io.disconnect();
  };
}

/**
 * Starfield parallax: write the scroll position into `--hv-sky-y`; the near and
 * far layers shift by different factors (the factors live in Starfield's CSS,
 * this only supplies the number).
 * - rAF-throttled, so at most one write per frame; the passive listener never
 *   blocks scrolling.
 * - Reduced motion, or no starfield on the page, attaches no listener at all.
 * @returns cleanup function (removes the listener).
 */
export function initSkyParallax(): () => void {
  if (typeof document === "undefined") return () => {};

  const sky = document.querySelector<HTMLElement>(".hv-sky");
  if (!sky || prefersReducedMotion()) return () => {};

  let ticking = false;
  const apply = () => {
    ticking = false;
    sky.style.setProperty("--hv-sky-y", `${window.scrollY}px`);
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(apply);
  };

  apply();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

/**
 * Bidirectional chart resonance: hovering or focusing either a star chart
 * marker (`[data-chart-id]`) or its matching catalog card (`[data-entry-id]`)
 * illuminates both synchronously via `.is-linked`.
 * @returns cleanup function (removes attached listeners).
 */
export function initChartLink(): () => void {
  if (typeof document === "undefined") return () => {};

  const markers = Array.from(document.querySelectorAll<HTMLElement | SVGElement>("[data-chart-id]"));
  const entries = Array.from(document.querySelectorAll<HTMLElement>("[data-entry-id]"));
  if (markers.length === 0 && entries.length === 0) return () => {};

  type Bucket = {
    targets: (HTMLElement | SVGElement)[];
    sources: Set<Element>;
  };
  const buckets = new Map<string, Bucket>();
  const ensure = (id: string): Bucket => {
    let b = buckets.get(id);
    if (!b) {
      b = { targets: [], sources: new Set() };
      buckets.set(id, b);
    }
    return b;
  };

  for (const el of markers) {
    const id = el.getAttribute("data-chart-id");
    if (id) ensure(id).targets.push(el);
  }
  for (const el of entries) {
    const id = el.getAttribute("data-entry-id");
    if (id) ensure(id).targets.push(el);
  }

  const sync = (bucket: Bucket) => {
    const active = bucket.sources.size > 0;
    for (const target of bucket.targets) {
      target.classList.toggle("is-linked", active);
    }
  };

  const cleanups: (() => void)[] = [];
  for (const bucket of buckets.values()) {
    for (const el of bucket.targets) {
      const onEnter = () => {
        bucket.sources.add(el);
        sync(bucket);
      };
      const onLeave = () => {
        bucket.sources.delete(el);
        sync(bucket);
      };
      const onFocusOut = (ev: Event) => {
        const next = (ev as FocusEvent).relatedTarget as Node | null;
        if (next && el.contains(next)) return;
        bucket.sources.delete(el);
        sync(bucket);
      };
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
      el.addEventListener("focusin", onEnter);
      el.addEventListener("focusout", onFocusOut);
      cleanups.push(() => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
        el.removeEventListener("focusin", onEnter);
        el.removeEventListener("focusout", onFocusOut);
      });
    }
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}
