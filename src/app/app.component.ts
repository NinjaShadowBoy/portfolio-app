import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/ui/header/header.component';
import { BreadcrumbComponent } from './shared/ui/breadcrumb/breadcrumb.component';
import { FooterComponent } from './shared/ui/footer/footer.component';
import { NotificationContainerComponent } from './shared/ui/notification-container/notification-container.component';
import { BackToTopComponent } from './shared/ui/back-to-top/back-to-top.component';
import { MascotComponent } from './features/chat/mascot/mascot.component';
import { ChatPaneComponent } from './features/chat/chat-pane/chat-pane.component';
import { ChatUiService } from './core/services/chat-ui.service';
import { IdentityService } from './core/services/identity.service';
import { UiStateService } from './core/services/ui-state.service';
import { UiVersionService } from './core/services/ui-version.service';

const SECTIONS = ['/home', '/projects', '/publications', '/about', '/contact'];
/** A wheel gesture is one step only after this much silence at the page floor. */
const WHEEL_LATCH_MS = 300;
/** One illustration pulse per settled scroll gesture, independent of the page-turn latch. */
const PULSE_LATCH_MS = 600;
const SWIPE_MIN_PX = 40;
const PULSE_SWIPE_MIN_PX = 10;
const ILLUSTRATION_STEP_MS = 400;

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    BreadcrumbComponent,
    RouterOutlet,
    FooterComponent,
    NotificationContainerComponent,
    BackToTopComponent,
    MascotComponent,
    ChatPaneComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  host: {
    '[class.ui-console]': 'uiVersion.isConsole()',
    '[class.ui-classic]': 'uiVersion.isClassic()',
    '(window:menu-step)': 'onMenuStep()',
    '(window:touchstart)': 'onTouchStart($event)',
    '(window:touchmove)': 'onTouchMove($event)',
    '(window:touchend)': 'onTouchEnd($event)',
    '(window:pointermove)': 'onPointerMove($event)',
    '(window:focusin)': 'onFocusIn($event)',
    '(window:keydown)': 'onShellKeydown($event)',
  },
})
export class AppComponent {
  private readonly header = viewChild(HeaderComponent);
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');
  private readonly background = viewChild<ElementRef<HTMLObjectElement>>('background');
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly uiState = inject(UiStateService);
  protected readonly uiVersion = inject(UiVersionService);

  private illustration: SVGSVGElement | null = null;
  private illustrationFrame: number | null = null;
  private side: 'left' | 'right' = 'right';
  private bottomArmed = false;
  private wheelSettled = false;
  private wheelTimer: ReturnType<typeof setTimeout> | null = null;
  private zoneTimer: ReturnType<typeof setTimeout> | null = null;
  private pulseSettled = true;
  private pulseTimer: ReturnType<typeof setTimeout> | null = null;
  private touchStartY = 0;
  private touchStartedAtBottom = false;
  private touchPulsed = false;
  private readonly wheelListener = (event: WheelEvent) => this.onWheel(event);
  private readonly leftMomentumBlocker = (event: WheelEvent) => {
    if (this.uiVersion.isConsole() && !event.defaultPrevented && this.uiState.activeWheelZone() === 'left') {
      event.preventDefault();
    }
  };

  /** The pane chunk is fetched the first time the launcher opens it. */
  protected readonly chatUi = inject(ChatUiService);

  constructor() {
    // Resolve the current identity (real or anonymous) on startup.
    inject(IdentityService);
    // A cached load can fire before the (load) binding attaches; re-check in the browser.
    afterNextRender(() => {
      const bg = this.background()?.nativeElement;
      if (bg) this.freezeIllustration(bg);
    });
    // Re-bind or release the background illustration whenever the user flips Classic <-> Console.
    effect(() => {
      const bg = this.background()?.nativeElement;
      if (bg) {
        this.freezeIllustration(bg);
      } else {
        this.cancelIllustrationTween();
        this.illustration = null;
      }
    });
    // Attach a non-passive blocker ONLY during the brief 300ms left-rail wheel latch;
    // the permanent window wheel listener stays passive so scrolling runs on the GPU compositor.
    const unsubZone = this.uiState.onWheelZoneChange((zone) => {
      const view = this.document.defaultView;
      if (!view) return;
      if (zone === 'left') {
        view.addEventListener('wheel', this.leftMomentumBlocker, { passive: false });
      } else {
        view.removeEventListener('wheel', this.leftMomentumBlocker);
      }
    });
    this.document.defaultView?.addEventListener('wheel', this.wheelListener, { passive: true });
    this.destroyRef.onDestroy(() => {
      unsubZone();
      this.document.defaultView?.removeEventListener('wheel', this.wheelListener);
      this.document.defaultView?.removeEventListener('wheel', this.leftMomentumBlocker);
      this.clearWheelTimer();
      this.clearZoneTimer();
      this.clearPulseTimer();
      this.cancelIllustrationTween();
    });
  }

  /**
   * A plain #fragment link resolves against <base href>, so it would navigate
   * to the home page. Move focus to <main> instead.
   */
  skipToMain(event: Event) {
    event.preventDefault();
    this.main().nativeElement.focus();
  }

  onIllustrationLoad(event: Event) {
    if (event.target instanceof HTMLObjectElement) this.freezeIllustration(event.target);
  }

  private freezeIllustration(object: HTMLObjectElement) {
    const svg = object.contentDocument?.querySelector<SVGSVGElement>('svg');
    if (!svg) return;
    this.cancelIllustrationTween();
    svg.pauseAnimations();
    this.illustration = svg;
  }

  /** One discrete step of the frozen illustration, driven by menu or page turns. */
  onMenuStep() {
    const svg = this.illustration;
    if (!svg) return;
    const view = this.document.defaultView;
    this.cancelIllustrationTween(view);
    const from = svg.getCurrentTime();
    const target = from + 0.75;
    if (!view || view.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      svg.setCurrentTime(target);
      svg.pauseAnimations();
      return;
    }
    const started = view.performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - started) / ILLUSTRATION_STEP_MS);
      const eased = 1 - (1 - progress) ** 3;
      svg.setCurrentTime(from + (target - from) * eased);
      if (progress < 1) {
        this.illustrationFrame = view.requestAnimationFrame(step);
      } else {
        this.illustrationFrame = null;
        svg.setCurrentTime(target);
        svg.pauseAnimations();
      }
    };
    this.illustrationFrame = view.requestAnimationFrame(step);
  }

  private cancelIllustrationTween(view: Window | null = this.document.defaultView) {
    if (this.illustrationFrame === null || !view) return;
    view.cancelAnimationFrame(this.illustrationFrame);
    this.illustrationFrame = null;
  }

  protected nextSection(current: string, delta = 1): string {
    const prefix = current === '/fr' || current.startsWith('/fr/') ? '/fr' : '';
    const path = current.slice(prefix.length).split(/[?#]/)[0] || '/home';
    const found = SECTIONS.findIndex((s) => path === s || path.startsWith(`${s}/`));
    const index = found >= 0 ? found : 0;
    return prefix + SECTIONS[(index + delta + SECTIONS.length * 2) % SECTIONS.length];
  }

  private atTop(): boolean {
    const view = this.document.defaultView;
    return !view || view.scrollY <= 4;
  }

  private atBottom(): boolean {
    const view = this.document.defaultView;
    return (
      !!view &&
      view.scrollY + view.innerHeight >= this.document.documentElement.scrollHeight - 8
    );
  }

  /** The rail and the assistant own their own gestures. */
  private isExcluded(target: EventTarget | null): boolean {
    return target instanceof Element && !!target.closest('app-header, app-mascot, app-chat-pane');
  }

  private isAssistant(target: EventTarget | null): boolean {
    return target instanceof Element && !!target.closest('app-mascot, app-chat-pane');
  }

  /** Hovering over the header selects the menu; anywhere else selects the page. */
  private setSide(target: EventTarget | null) {
    this.side =
      this.header()?.isMenuOpen() || (target instanceof Element && !!target.closest('app-header'))
        ? 'left'
        : 'right';
  }

  onPointerMove(event: PointerEvent) {
    if (event.defaultPrevented || this.isAssistant(event.target)) return;
    this.setSide(event.target);
  }

  onFocusIn(event: FocusEvent) {
    if (event.defaultPrevented || this.isAssistant(event.target)) return;
    // A deliberate focus change beats a stale pointer position.
    this.setSide(event.target);
  }

  onShellKeydown(event: KeyboardEvent) {
    if (!this.uiVersion.isConsole()) return;
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    const target = event.target;
    if (
      target instanceof Element &&
      (!!target.closest('input, textarea, select, [contenteditable="true"]') ||
        this.isAssistant(target))
    ) {
      return;
    }
    if (this.header()?.isMenuOpen() || (target instanceof Element && !!target.closest('.sidebar'))) {
      this.side = 'left';
    }

    switch (event.key) {
      case 'ArrowRight':
        this.side = 'right';
        this.main().nativeElement.focus({ preventScroll: true });
        event.preventDefault();
        return;
      case 'ArrowLeft':
        this.side = 'left';
        this.header()?.focusReel();
        event.preventDefault();
        return;
      case 'ArrowDown':
      case 'ArrowUp': {
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        if (this.side === 'left') {
          event.preventDefault();
          this.header()?.stepMenu(delta);
          return;
        }
        const atEdge = delta === 1 ? this.atBottom() : this.atTop();
        if (!atEdge) {
          // If focus was still on a left-rail link after clicking it, hand focus to <main>
          // so native ArrowUp/ArrowDown scrolls the page rather than the fixed sidebar.
          if (this.document.activeElement?.closest('app-header')) {
            this.main().nativeElement.focus({ preventScroll: true });
          }
          return;
        }
        event.preventDefault();
        if (!event.repeat) this.turnSection(delta);
        return;
      }
    }
  }

  onWheel(event: WheelEvent) {
    if (!this.uiVersion.isConsole()) return;
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const zone = this.uiState.activeWheelZone();
    if (zone === 'left') return;
    if (zone !== 'right' && this.isExcluded(event.target)) return;
    this.side = 'right';
    this.claimRightZone();
    if (event.deltaY <= 0 || !this.atBottom()) {
      this.disarm();
      return;
    }
    if (this.bottomArmed && this.wheelSettled) {
      this.pulseIllustration();
      this.turnPage(false);
      return;
    }
    // Pulse only on the arming step at the page floor, never during mid-page scrolling.
    this.pulseIllustration();
    this.bottomArmed = true;
    this.wheelSettled = false;
    this.clearWheelTimer();
    this.wheelTimer = setTimeout(() => (this.wheelSettled = true), WHEEL_LATCH_MS);
  }

  onTouchStart(event: TouchEvent) {
    if (!this.uiVersion.isConsole()) return;
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || this.isExcluded(event.target)) return;
    this.touchStartY = event.touches[0]?.clientY ?? 0;
    this.touchStartedAtBottom = this.atBottom();
    this.touchPulsed = false;
  }

  onTouchMove(event: TouchEvent) {
    if (!this.uiVersion.isConsole()) return;
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || this.isExcluded(event.target) || this.touchPulsed) return;
    const y = event.touches[0]?.clientY ?? this.touchStartY;
    if (Math.abs(this.touchStartY - y) > PULSE_SWIPE_MIN_PX) {
      this.touchPulsed = true;
      this.pulseIllustration();
    }
  }

  onTouchEnd(event: TouchEvent) {
    if (!this.uiVersion.isConsole()) return;
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || this.isExcluded(event.target)) return;
    const endY = event.changedTouches[0]?.clientY ?? this.touchStartY;
    if (this.touchStartedAtBottom && this.touchStartY - endY > SWIPE_MIN_PX) {
      this.pulseIllustration();
      this.turnPage(false);
      return;
    }
    // A swipe that merely reaches the floor arms the next gesture.
    if (this.atBottom()) {
      this.bottomArmed = true;
      this.wheelSettled = true;
      this.clearWheelTimer();
    } else {
      this.disarm();
    }
  }

  /** One smooth transition per settled scroll gesture, without taking over scrolling. */
  private pulseIllustration() {
    if (!this.pulseSettled) return;
    this.pulseSettled = false;
    this.clearPulseTimer();
    this.pulseTimer = setTimeout(() => {
      this.pulseSettled = true;
      this.pulseTimer = null;
    }, PULSE_LATCH_MS);
    this.onMenuStep();
  }

  private turnSection(delta: number, pulse = true) {
    this.disarm();
    const target = this.nextSection(this.router.url, delta);
    this.header()?.syncStep(delta, target);
    void this.router.navigateByUrl(target);
    if (pulse) this.onMenuStep();
    this.document.defaultView?.scrollTo(0, 0);
  }

  private turnPage(pulse = true) {
    this.turnSection(1, pulse);
  }

  private claimRightZone() {
    if (this.uiState.activeWheelZone() !== 'right') {
      this.uiState.claimWheelZone('right');
    }
    this.clearZoneTimer();
    this.zoneTimer = setTimeout(() => {
      this.uiState.releaseWheelZone('right');
      this.zoneTimer = null;
    }, WHEEL_LATCH_MS);
  }

  private disarm() {
    this.bottomArmed = false;
    this.wheelSettled = false;
    this.touchStartedAtBottom = false;
    this.touchPulsed = false;
    this.clearWheelTimer();
  }

  private clearWheelTimer() {
    if (this.wheelTimer !== null) {
      clearTimeout(this.wheelTimer);
      this.wheelTimer = null;
    }
  }

  private clearZoneTimer() {
    if (this.zoneTimer !== null) {
      clearTimeout(this.zoneTimer);
      this.zoneTimer = null;
    }
  }

  private clearPulseTimer() {
    if (this.pulseTimer !== null) {
      clearTimeout(this.pulseTimer);
      this.pulseTimer = null;
    }
  }
}
