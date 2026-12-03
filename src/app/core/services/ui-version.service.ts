import { ApplicationRef, computed, effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

export type UiVersion = 'console' | 'classic';

export interface MorphOrigin {
  x: number;
  y: number;
}

const STORAGE_KEY = 'portfolio-ui-version';
const DEFAULT_VERSION: UiVersion = 'console';
const MORPH_DURATION_MS = 920;
const FALLBACK_MIDPOINT_MS = 380;
const FALLBACK_TOTAL_MS = 820;

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike;
};

/** 8 vertices of a regular octagon centered at (cx, cy), rotated by rotationDeg. */
function octagonPoints(cx: number, cy: number, radius: number, rotationDeg: number): string[] {
  const pts: string[] = [];
  for (let i = 0; i < 8; i++) {
    const angle = ((i * 45 + 22.5 + rotationDeg) * Math.PI) / 180;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
  }
  return pts;
}

/** Solid regular octagon clip-path. */
function octagonPolygon(cx: number, cy: number, radius: number, rotationDeg: number): string {
  return `polygon(${octagonPoints(cx, cy, radius, rotationDeg).join(', ')})`;
}

/** Hollow octagonal prism-rim clip-path (18 vertices: outer CW + inner CCW) for razor-sharp edge glow. */
function octagonRingPolygon(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  rotationDeg: number,
): string {
  const outer = octagonPoints(cx, cy, Math.max(0, outerRadius), rotationDeg);
  const inner = octagonPoints(cx, cy, Math.max(0, innerRadius), rotationDeg);
  const ring = [
    ...outer,
    outer[0],
    inner[0],
    inner[7],
    inner[6],
    inner[5],
    inner[4],
    inner[3],
    inner[2],
    inner[1],
    inner[0],
  ];
  return `polygon(${ring.join(', ')})`;
}

@Injectable({ providedIn: 'root' })
export class UiVersionService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly document = inject(DOCUMENT);
  private readonly appRef = inject(ApplicationRef);

  readonly version = signal<UiVersion>(this.loadInitialVersion());
  readonly isConsole = computed(() => this.version() === 'console');
  readonly isClassic = computed(() => this.version() === 'classic');

  /** Active while the geometric aperture / curtain morph is running. */
  readonly isTransitioning = signal(false);
  /** True only when using the CSS curtain fallback (browsers without View Transitions). */
  readonly usesFallbackCurtain = signal(false);
  readonly transitionTarget = signal<UiVersion | null>(null);
  readonly morphOrigin = signal<MorphOrigin>({ x: 0, y: 0 });

  private fallbackSwapTimer: ReturnType<typeof setTimeout> | null = null;
  private fallbackDoneTimer: ReturnType<typeof setTimeout> | null = null;
  private morphLocked = false;

  constructor() {
    this.syncDocumentAttribute(this.version());
    if (!this.isBrowser) return;

    effect(() => {
      const current = this.version();
      this.syncDocumentAttribute(current);
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch {
        // Storage can be blocked in private contexts; keep working in-memory.
      }
    });
  }

  toggle(origin?: MorphOrigin): void {
    this.setVersion(this.version() === 'console' ? 'classic' : 'console', origin);
  }

  /** Convenience helper for button click handlers to radiate the portal from the button. */
  toggleFromEvent(event?: Event): void {
    const target = event?.currentTarget instanceof HTMLElement ? event.currentTarget : null;
    if (target) {
      const rect = target.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        this.toggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
        return;
      }
    }
    this.toggle();
  }

  setVersion(next: UiVersion, origin?: MorphOrigin): void {
    if (next === this.version() || this.morphLocked || this.isTransitioning()) return;

    const view = this.document.defaultView;
    const reduceMotion = view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (!this.isBrowser || !view || reduceMotion) {
      this.version.set(next);
      this.syncDocumentAttribute(next);
      return;
    }

    const cx = origin?.x ?? view.innerWidth / 2;
    const cy = origin?.y ?? view.innerHeight / 2;
    const maxRadius =
      Math.hypot(Math.max(cx, view.innerWidth - cx), Math.max(cy, view.innerHeight - cy)) * 1.18;

    this.morphOrigin.set({ x: cx, y: cy });
    this.transitionTarget.set(next);

    const root = this.document.documentElement;
    root.style.setProperty('--morph-x', `${cx.toFixed(1)}px`);
    root.style.setProperty('--morph-y', `${cy.toFixed(1)}px`);
    root.style.setProperty('--morph-r', `${maxRadius.toFixed(1)}px`);

    const vtDoc = this.document as ViewTransitionDocument;
    if (typeof vtDoc.startViewTransition === 'function') {
      this.runViewTransition(vtDoc, next, cx, cy, maxRadius);
    } else {
      this.runFallbackCurtain(next);
    }
  }

  private runViewTransition(
    doc: ViewTransitionDocument,
    next: UiVersion,
    cx: number,
    cy: number,
    maxRadius: number,
  ): void {
    const root = this.document.documentElement;
    const directionClass = next === 'console' ? 'ui-morph-to-console' : 'ui-morph-to-classic';

    this.morphLocked = true;
    this.usesFallbackCurtain.set(false);
    root.classList.add('ui-morphing', directionClass);

    let vt: ViewTransitionLike;
    try {
      vt = doc.startViewTransition!(() => {
        // Mount the portal only in the NEW snapshot so the OLD snapshot stays untouched.
        this.isTransitioning.set(true);
        this.version.set(next);
        this.syncDocumentAttribute(next);
        this.appRef.tick();
      });
    } catch {
      this.version.set(next);
      this.syncDocumentAttribute(next);
      this.cleanupTransition(directionClass);
      return;
    }

    const easing = 'cubic-bezier(0.76, 0, 0.24, 1)';
    const dir = next === 'console' ? 1 : -1;

    vt.ready
      .then(() => {
        const r0 = 0;
        const r1 = maxRadius * 0.34;
        const r2 = maxRadius * 0.78;
        const r3 = maxRadius * 1.18;

        const a0 = -28 * dir;
        const a1 = -12 * dir;
        const a2 = 4 * dir;
        const a3 = 18 * dir;

        root.animate(
          [
            { clipPath: octagonPolygon(cx, cy, r0, a0) },
            { clipPath: octagonPolygon(cx, cy, r1, a1), offset: 0.35 },
            { clipPath: octagonPolygon(cx, cy, r2, a2), offset: 0.72 },
            { clipPath: octagonPolygon(cx, cy, r3, a3) },
          ],
          {
            duration: MORPH_DURATION_MS,
            easing,
            pseudoElement: '::view-transition-new(root)',
            fill: 'both',
          },
        );

        root.animate(
          [
            { transform: 'scale(1)', filter: 'brightness(1) blur(0px)' },
            { transform: 'scale(0.965)', filter: 'brightness(0.72) blur(3px)' },
          ],
          {
            duration: MORPH_DURATION_MS,
            easing,
            pseudoElement: '::view-transition-old(root)',
            fill: 'both',
          },
        );

        root.animate(
          [
            { clipPath: octagonRingPolygon(cx, cy, 10, 0, a0), opacity: 0 },
            { clipPath: octagonRingPolygon(cx, cy, r1 + 14, Math.max(0, r1 - 5), a1), opacity: 1, offset: 0.35 },
            { clipPath: octagonRingPolygon(cx, cy, r2 + 16, Math.max(0, r2 - 6), a2), opacity: 0.92, offset: 0.72 },
            { clipPath: octagonRingPolygon(cx, cy, r3 + 18, Math.max(0, r3 - 4), a3), opacity: 0 },
          ],
          {
            duration: MORPH_DURATION_MS,
            easing,
            pseudoElement: '::view-transition-new(ui-morph-portal)',
            fill: 'both',
          },
        );
      })
      .catch(() => {
        // Animation API or pseudo-element unavailable; View Transition still resolves cleanly.
      });

    vt.finished.finally(() => {
      this.cleanupTransition(directionClass);
    });
  }

  private runFallbackCurtain(next: UiVersion): void {
    const root = this.document.documentElement;
    const directionClass = next === 'console' ? 'ui-morph-to-console' : 'ui-morph-to-classic';

    this.clearFallbackTimers();
    this.isTransitioning.set(true);
    this.usesFallbackCurtain.set(true);
    root.classList.add('ui-morphing', directionClass);

    this.fallbackSwapTimer = setTimeout(() => {
      this.version.set(next);
      this.syncDocumentAttribute(next);
    }, FALLBACK_MIDPOINT_MS);

    this.fallbackDoneTimer = setTimeout(() => {
      this.cleanupTransition(directionClass);
    }, FALLBACK_TOTAL_MS);
  }

  private cleanupTransition(directionClass: string): void {
    this.clearFallbackTimers();
    this.morphLocked = false;
    this.document.documentElement.classList.remove('ui-morphing', directionClass);
    this.isTransitioning.set(false);
    this.usesFallbackCurtain.set(false);
    this.transitionTarget.set(null);
  }

  private clearFallbackTimers(): void {
    if (this.fallbackSwapTimer !== null) {
      clearTimeout(this.fallbackSwapTimer);
      this.fallbackSwapTimer = null;
    }
    if (this.fallbackDoneTimer !== null) {
      clearTimeout(this.fallbackDoneTimer);
      this.fallbackDoneTimer = null;
    }
  }

  private syncDocumentAttribute(version: UiVersion): void {
    this.document.documentElement.setAttribute('data-ui', version);
  }

  private loadInitialVersion(): UiVersion {
    if (!this.isBrowser) return DEFAULT_VERSION;
    try {
      const param = new URLSearchParams(window.location.search).get('ui');
      if (param === 'classic' || param === 'console') return param;
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'classic' || stored === 'console') return stored;
    } catch {
      // Ignore storage/URL parsing errors in restricted environments.
    }
    return DEFAULT_VERSION;
  }
}
