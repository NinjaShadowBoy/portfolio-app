import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  LOCALE_ID,
  signal,
  viewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationStart, RouterLink, Router, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { IdentityService } from '../../../core/services/identity.service';
import { ThemeService } from '../../../core/services/theme.service';
import { UiStateService } from '../../../core/services/ui-state.service';
import { UiVersionService } from '../../../core/services/ui-version.service';
import { ScrollStateService } from '../../../core/services/scroll-state.service';
import { UserAvatarComponent } from '../user-avatar/user-avatar.component';
import { CvMenuComponent } from '../cv-menu/cv-menu.component';
import { FlagComponent } from '../flag/flag.component';

const WHEEL_LATCH_MS = 300;

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, UserAvatarComponent, CvMenuComponent, FlagComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  host: {
    '(document:keydown.escape)': 'onEscape()',
    '[class.scrolled-away]': 'scrollState.headerHidden()',
    '[class.menu-open]': 'isMenuOpen()',
    '[class.ui-console]': 'uiVersion.isConsole()',
    '[class.ui-classic]': 'uiVersion.isClassic()',
    // A keyboard or screen reader user moving into the hidden header brings it back.
    '(focusin)': 'scrollState.revealHeader()',
  },
})
export class HeaderComponent {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private auth = inject(AuthService);
  private themeService = inject(ThemeService);
  private uiState = inject(UiStateService);
  readonly uiVersion = inject(UiVersionService);
  private router = inject(Router);
  readonly currentLang = inject(LOCALE_ID);
  readonly otherLang = this.currentLang === 'en' ? 'fr' : 'en';
  /** The other language named in itself, as language switchers usually do. */
  readonly otherLangName = this.otherLang === 'fr' ? 'Français' : 'English';

  readonly navItems = [
    { label: $localize`:Nav home link@@navHome:Home`, link: '/home' },
    { label: $localize`:Nav projects link@@navProjects:Projects`, link: '/projects' },
    { label: $localize`:Nav publications link@@navPublications:Publications`, link: '/publications' },
    { label: $localize`:Nav about link@@navAbout:About Me`, link: '/about' },
    { label: $localize`:Nav contact link@@navContact:Contact Me`, link: '/contact' },
  ];

  readonly isAuthenticated = this.auth.isAuthenticated;
  readonly isAdmin = this.auth.isAdmin;
  readonly user = this.auth.user;
  readonly identity = inject(IdentityService).identity;
  readonly currentTheme = this.themeService.currentTheme;

  /** One more blade appears at the end of the strip for admins. */
  readonly items = computed(() => [
    ...this.navItems,
    ...(this.isAuthenticated() && this.isAdmin()
      ? [{ label: $localize`:Header admin link@@headerAdmin:Admin`, link: '/admin' }]
      : []),
  ]);

  readonly isMenuOpen = signal(false);
  readonly isAnimating = signal(false);
  /** Unbounded: stepping past Contact lands on the next Home, not back at slot 0. */
  readonly menuPosition = signal(Math.max(0, this.indexForUrl(this.router.url)));
  /** Kept for compatibility; the strip is driven by menuPosition. */
  readonly menuIndex = computed(() => this.mod(this.menuPosition()));
  private wheelLatched = false;
  private wheelTimer: ReturnType<typeof setTimeout> | null = null;
  private touchStartY: number | null = null;
  private readonly hamburger = viewChild<ElementRef<HTMLButtonElement>>('hamburger');
  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');

  /** Phones only: the sticky header slides away while scrolling down and returns on scroll up. */
  readonly scrollState = inject(ScrollStateService);
  /**
   * Phones only: the browser prefers the other language, so the header shows the
   * switch instead of leaving it in the drawer. Browser-only, so SSR output is the same for all.
   */
  readonly suggestLanguage = signal(false);

  /** True when the first site language (en or fr) in the browser's list is not this page's. */
  prefersOtherLanguage(languages: readonly string[]): boolean {
    const preferred = languages.map((tag) => tag.toLowerCase().split('-')[0]).find((l) => l === 'en' || l === 'fr');
    return preferred === this.otherLang;
  }

  /** Router URLs exclude the locale prefix (it lives in <base href>), but be tolerant. */
  private path(url: string): string {
    return url.replace(/^\/(?:en|fr)(?=\/|$)/, '') || '/';
  }

  private indexForUrl(url: string): number {
    const list = this.items();
    const path = this.path(url).split(/[?#]/)[0] || '/';
    if (path === '/') return 0;
    const index = list.findIndex((item) => path === item.link || path.startsWith(`${item.link}/`));
    if (index >= 0) return index;
    return path === '/admin' || path.startsWith('/admin/') ? list.length : -1;
  }

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => {
      this.document.documentElement.style.overflow = '';
      if (this.wheelTimer !== null) clearTimeout(this.wheelTimer);
      this.uiState.releaseWheelZone('left');
    });
    // Browser only: the server cannot know the visitor's languages.
    afterNextRender(() => {
      this.suggestLanguage.set(this.prefersOtherLanguage(this.document.defaultView?.navigator.languages ?? []));
    });
    // Any navigation closes the drawer, including browser back while it is open.
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.closeMenu(false));
    // Keep the rail synced with every route change (arrows, wheel, CTAs, back/forward).
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        const target = this.indexForUrl(event.urlAfterRedirects);
        if (target >= 0 && this.mod(this.menuPosition()) !== target) {
          this.menuPosition.set(this.nearestSlot(target));
        }
      });
  }

  readonly langLabel = this.otherLang.toUpperCase();
  readonly langAriaLabel =
    this.otherLang === 'fr'
      ? $localize`:Header switch to French@@headerSwitchToFrench:Switch to French`
      : $localize`:Header switch to English@@headerSwitchToEnglish:Switch to English`;

  /**
   * The current page in the other locale. `en` is the source locale served at
   * `/` (no subPath in angular.json); only non-source locales get a URL prefix.
   */
  languageUrl(currentUrl = this.router.url): string {
    const path = currentUrl.replace(/^\/en(?=\/|$)/, '');
    const prefix = this.otherLang === 'en' ? '' : `/${this.otherLang}`;
    return `${prefix}${path}` || '/';
  }

  toggleLanguage() {
    // A full reload: the locale is a separate build, not a route.
    window.location.href = this.languageUrl();
  }

  toggleMenu() {
    if (this.isMenuOpen()) this.closeMenu();
    else this.openMenu();
  }

  openMenu() {
    if (this.isMenuOpen()) return;
    this.startTransition();
    this.isMenuOpen.set(true);
    this.uiState.setDrawerOpen(true);
    this.document.documentElement.style.overflow = 'hidden';
    // Focus once the drawer is visible; a visibility:hidden element cannot take focus.
    afterNextRender(() => this.closeButton()?.nativeElement.focus({ preventScroll: true }), {
      injector: this.injector,
    });
  }

  /** Closes the drawer. Focus goes back to the hamburger unless a link is taking the user elsewhere. */
  closeMenu(returnFocus = true) {
    if (!this.isMenuOpen()) return;
    this.startTransition();
    this.isMenuOpen.set(false);
    this.uiState.setDrawerOpen(false);
    this.document.documentElement.style.overflow = '';
    if (returnFocus) this.hamburger()?.nativeElement.focus({ preventScroll: true });
  }

  onEscape() {
    this.closeMenu();
  }

  private visibleMenuItems(scope: HTMLElement): HTMLElement[] {
    return [...scope.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
      (el) => el.getClientRects().length > 0 && (el.checkVisibility?.() ?? true),
    );
  }

  /** Positive modulo, so negative strip slots still map to real items. */
  mod(n: number): number {
    const count = this.items().length;
    return ((n % count) + count) % count;
  }

  itemFor(slot: number) {
    return this.items()[this.mod(slot)];
  }

  /** No wrap: the strip keeps its absolute distance from the centred slot. */
  menuOffset(slot: number): number {
    return slot - this.menuPosition();
  }

  reelScale(slot: number): number {
    return Math.max(0.56, 1 - Math.abs(this.menuOffset(slot)) * 0.12);
  }

  reelOpacity(slot: number): number {
    const distance = Math.abs(this.menuOffset(slot));
    return Math.max(0, 1 - Math.max(0, distance - 2) * 0.25);
  }

  /** Concrete transform string so the browser interpolates between reel steps without upscaling blur. */
  bladeTransform(offset: number): string {
    const scale = Math.max(0.56, 1 - Math.abs(offset) * 0.12);
    return `translateY(${offset * 48}px) rotateX(${offset * -15}deg) rotateY(${offset * -10}deg) scale(${scale})`;
  }

  /** Keeps closer blades strictly in front for reliable click hit-testing. */
  bladeZIndex(offset: number): number {
    return 100 - Math.abs(offset);
  }

  /** Slots beyond the visible strip (opacity 0) must not intercept clicks or focus. */
  isDistant(slot: number): boolean {
    return Math.abs(this.menuOffset(slot)) > 4;
  }

  /** Enough repeated slots to fill the wrapper, including its transparent fade. */
  readonly slots = computed(() => {
    const radius = this.items().length + 2;
    const p = this.menuPosition();
    return Array.from({ length: radius * 2 + 1 }, (_, i) => p - radius + i);
  });

  /** Nearest absolute slot for an item index, so link clicks do not jump the strip. */
  private nearestSlot(index: number): number {
    const count = this.items().length;
    const current = this.menuPosition();
    const signed = ((index - current + count + count / 2) % count) - count / 2;
    return current + signed;
  }

  private focusSlot(position: number): void {
    const blade = this.host.nativeElement.querySelector<HTMLElement>(`.menu-wheel [data-reel-slot="${position}"]`);
    blade?.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
  }

  /** Centres the clicked blade and navigates directly so clicks never drop mid-animation. */
  onBladeClick(slot: number, event?: MouseEvent): void {
    // Let modified / middle clicks open in a new tab naturally.
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)) {
      return;
    }
    const item = this.itemFor(slot);
    const prev = this.menuPosition();
    if (slot !== prev) {
      this.menuPosition.set(slot);
      this.document.defaultView?.dispatchEvent(
        new CustomEvent('menu-step', { detail: { index: this.mod(slot), delta: slot - prev, position: slot } }),
      );
    }
    if (item) {
      event?.preventDefault();
      if (this.path(this.router.url) !== item.link) {
        void this.router.navigateByUrl(item.link);
      }
    }
  }

  /** Syncs the rail directionally with page turns triggered from the main pane (arrows/wheel). */
  syncStep(delta: number, targetUrl?: string): void {
    const target = targetUrl ? this.indexForUrl(targetUrl) : -1;
    if (target >= 0) {
      const next = this.menuPosition() + delta;
      this.menuPosition.set(this.mod(next) === target ? next : this.nearestSlot(target));
    } else if (delta !== 0) {
      this.menuPosition.set(this.menuPosition() + delta);
    }
  }

  private stepTo(position: number, delta: number): void {
    this.menuPosition.set(position);
    this.focusSlot(position);
    this.document.defaultView?.dispatchEvent(
      new CustomEvent('menu-step', { detail: { index: this.mod(position), delta, position } }),
    );
    const item = this.itemFor(position);
    if (item && this.path(this.router.url) !== item.link) {
      // Defer navigation one frame so the transform transition can start before route work.
      this.document.defaultView?.requestAnimationFrame(() => {
        if (this.path(this.router.url) !== item.link) void this.router.navigateByUrl(item.link);
      });
    }
  }

  /** Public so the app shell can drive the left pane from its pointer-aware arrow handler. */
  stepMenu(delta: number): void {
    if (delta === 0) return;
    this.stepTo(this.menuPosition() + delta, delta);
  }

  /** Public so ArrowLeft in the app shell can hand focus back to the reel. */
  focusReel(): void {
    this.focusSlot(this.menuPosition());
  }

  /** Home/End jump to the nearest absolute slot; arrows belong to the app shell. */
  onMenuKeydown(event: KeyboardEvent) {
    if (!this.uiVersion.isConsole()) return;
    const toEdge = event.key === 'Home' ? 'first' : event.key === 'End' ? 'last' : undefined;
    if (!toEdge) return;
    // Don't steal Home/End from text fields or submenus that handle themselves.
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const index = toEdge === 'first' ? 0 : this.items().length - 1;
    const position = this.nearestSlot(index);
    this.stepTo(position, position - this.menuPosition());
  }

  /** Scrolling over the menu moves the selection, one step per continuous gesture. */
  onMenuScroll(event: WheelEvent) {
    if (!this.uiVersion.isConsole()) return;
    if (event.defaultPrevented) return;
    // A right-owned gesture retargeted onto the rail must bubble to the app shell.
    const zone = this.uiState.activeWheelZone();
    if (zone !== null && zone !== 'left') return;
    if (event.deltaY === 0 || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    if (this.wheelTimer !== null) clearTimeout(this.wheelTimer);
    this.wheelTimer = setTimeout(() => {
      this.wheelLatched = false;
      this.wheelTimer = null;
      this.uiState.releaseWheelZone('left');
    }, WHEEL_LATCH_MS);
    // One continuous gesture, however many wheel events it fires, is one step.
    if (this.wheelLatched) return;
    this.wheelLatched = true;
    this.uiState.claimWheelZone('left');
    this.stepMenu(event.deltaY > 0 ? 1 : -1);
  }

  /** One swipe is one step; step on first touchmove past threshold, not touchend. */
  onTouchStart(event: TouchEvent) {
    if (!this.uiVersion.isConsole()) return;
    event.stopPropagation();
    this.touchStartY = event.changedTouches[0]?.clientY ?? null;
  }

  onTouchMove(event: TouchEvent) {
    if (!this.uiVersion.isConsole()) return;
    event.stopPropagation();
    const startY = this.touchStartY;
    if (startY === null) return;
    const currentY = event.changedTouches[0]?.clientY;
    if (currentY === undefined) return;
    const delta = currentY - startY;
    if (Math.abs(delta) <= 40) return;
    event.preventDefault();
    this.touchStartY = null;
    this.stepMenu(delta < 0 ? 1 : -1);
  }

  onTouchEnd(event: TouchEvent) {
    if (!this.uiVersion.isConsole()) return;
    event.stopPropagation();
    this.touchStartY = null;
  }

  /** Keeps Tab and Shift+Tab inside the open drawer (it is aria-modal). */
  onSidebarKeydown(event: KeyboardEvent) {
    if (event.key !== 'Tab') return;
    const sidebar = event.currentTarget as HTMLElement;
    const focusable = this.visibleMenuItems(sidebar);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = this.document.activeElement;
    if (event.shiftKey && (active === first || !sidebar.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /** `will-change` only while the drawer slides, so the layer is not kept alive when idle. */
  private startTransition() {
    const reduceMotion = this.document.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    this.isAnimating.set(!reduceMotion);
  }

  onSidebarTransitionEnd(event: TransitionEvent) {
    if (event.target === event.currentTarget && event.propertyName === 'transform') {
      this.isAnimating.set(false);
    }
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  toggleUiVersion(event: Event) {
    this.closeMenu(false);
    this.uiVersion.toggleFromEvent(event);
  }
}
