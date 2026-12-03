import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/ui/header/header.component';
import { provideRouter, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { IdentityService } from './core/services/identity.service';
import { ProjectDataService } from './core/services/project-data.service';
import { UiStateService } from './core/services/ui-state.service';
import { signal } from '@angular/core';

// Unit tests share one jsdom window (isolate: false); these overrides must not leak.
const scrollYDescriptor = Object.getOwnPropertyDescriptor(window, 'scrollY');
const innerHeightDescriptor = Object.getOwnPropertyDescriptor(window, 'innerHeight');
const scrollHeightDescriptor = Object.getOwnPropertyDescriptor(document.documentElement, 'scrollHeight');

function restoreProperty(target: object, name: string, original: PropertyDescriptor | undefined) {
  if (original) Object.defineProperty(target, name, original);
  else Reflect.deleteProperty(target, name);
}

describe('AppComponent', () => {
  beforeEach(async () => {
    // The deferred mascot asks GET /chat/config; keep it off the network.
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ enabled: false, remainingToday: null }), { status: 200 }),
      ),
    );
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]), provideHttpClient(), provideHttpClientTesting(),
        { provide: IdentityService, useValue: { identity: signal(null) } },
        { provide: ProjectDataService, useValue: { projects: () => [], getProject: () => undefined } },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    restoreProperty(window, 'scrollY', scrollYDescriptor);
    restoreProperty(window, 'innerHeight', innerHeightDescriptor);
    restoreProperty(document.documentElement, 'scrollHeight', scrollHeightDescriptor);
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  async function shell() {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const header = fixture.debugElement.query(By.directive(HeaderComponent))
      .componentInstance as HeaderComponent;
    const component = fixture.componentInstance as AppComponent;
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const stepMenu = vi.spyOn(header, 'stepMenu').mockImplementation(() => undefined);
    const syncStep = vi.spyOn(header, 'syncStep').mockImplementation(() => undefined);
    const focusReel = vi.spyOn(header, 'focusReel').mockImplementation(() => undefined);
    const pulse = vi.spyOn(component, 'onMenuStep').mockImplementation(() => undefined);
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
    return { el, header, component, navigate, stepMenu, syncStep, focusReel, pulse };
  }

  function setScroll(scrollY: number, innerHeight = 100, scrollHeight = 400) {
    Object.defineProperty(window, 'scrollY', { configurable: true, value: scrollY });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: innerHeight });
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: scrollHeight });
  }

  function setBottom(bottom: boolean) {
    setScroll(bottom ? 100 : 0, 100, bottom ? 200 : 400);
  }

  it('should render the application shell', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).not.toBeNull();
    expect(compiled.querySelector('main router-outlet')).not.toBeNull();
    expect(compiled.querySelector('app-notification-container')).not.toBeNull();
  });

  it('renders the animated illustration once as an aria-hidden shell background', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    const background = (fixture.nativeElement as HTMLElement).querySelector('.site-background');
    expect(background).not.toBeNull();
    expect(background?.getAttribute('data')).toContain('Ilustration-1-animated.svg');
    expect(background?.getAttribute('aria-hidden')).toBe('true');
    expect(background?.getAttribute('tabindex')).toBe('-1');
  });

  it('eases the frozen illustration to +0.75 on menu-step and leaves it paused', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    const object = (fixture.nativeElement as HTMLElement).querySelector('object.site-background') as HTMLObjectElement;
    const svg = {
      getCurrentTime: vi.fn(() => 2),
      setCurrentTime: vi.fn(),
      pauseAnimations: vi.fn(),
    };
    Object.defineProperty(object, 'contentDocument', {
      configurable: true,
      value: { querySelector: () => svg },
    });
    object.dispatchEvent(new Event('load'));

    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      frames.push(callback);
      return frames.length;
    });
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    vi.spyOn(window.performance, 'now').mockReturnValue(1000);

    const pausesBefore = svg.pauseAnimations.mock.calls.length;
    window.dispatchEvent(new CustomEvent('menu-step'));
    expect(frames).toHaveLength(1);
    expect(svg.setCurrentTime).not.toHaveBeenCalled();

    frames[0]!(1100); // 25% of 400ms, eased out
    expect(svg.setCurrentTime.mock.calls.at(-1)?.[0]).toBeCloseTo(
      2 + 0.75 * (1 - 0.75 ** 3), 5,
    );
    expect(frames).toHaveLength(2);
    expect(svg.pauseAnimations).toHaveBeenCalledTimes(pausesBefore);

    frames[1]!(1400);
    expect(svg.setCurrentTime.mock.calls.at(-1)?.[0]).toBeCloseTo(2.75, 5);
    expect(svg.pauseAnimations).toHaveBeenCalledTimes(pausesBefore + 1);
    expect(frames).toHaveLength(2);
  });

  it('turns pages in a fixed order and wraps in both directions', () => {
    const component = TestBed.createComponent(AppComponent).componentInstance as unknown as {
      nextSection(url: string, delta?: number): string;
    };
    expect(component.nextSection('/home')).toBe('/projects');
    expect(component.nextSection('/projects')).toBe('/publications');
    expect(component.nextSection('/contact')).toBe('/home');
    expect(component.nextSection('/home', -1)).toBe('/contact');
    expect(component.nextSection('/projects', -1)).toBe('/home');
  });

  it('routes arrows to the menu while the header is hovered, focused or open', async () => {
    const { el, header, navigate, stepMenu } = await shell();
    const appHeader = el.querySelector('app-header')!;
    const main = el.querySelector('main')!;

    appHeader.dispatchEvent(new MouseEvent('pointermove', { bubbles: true }));
    appHeader.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(stepMenu).toHaveBeenCalledWith(1);
    expect(navigate).not.toHaveBeenCalled();

    // Deliberate focus beats a stale pointer over the page.
    main.dispatchEvent(new MouseEvent('pointermove', { bubbles: true }));
    appHeader.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    expect(stepMenu).toHaveBeenCalledWith(-1);

    header.isMenuOpen.set(true);
    main.dispatchEvent(new MouseEvent('pointermove', { bubbles: true }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(stepMenu).toHaveBeenCalledWith(1);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('scrolls first with arrows on the right side, then turns pages and syncs the sidebar at top/bottom', async () => {
    const { el, navigate, stepMenu, syncStep } = await shell();
    const main = el.querySelector('main')!;
    main.dispatchEvent(new MouseEvent('pointermove', { bubbles: true }));

    // Mid-page: neither ArrowDown nor ArrowUp hijacks scrolling.
    setScroll(120, 100, 400);
    const midDown = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true });
    window.dispatchEvent(midDown);
    expect(midDown.defaultPrevented).toBe(false);
    expect(navigate).not.toHaveBeenCalled();

    const midUp = new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true });
    window.dispatchEvent(midUp);
    expect(midUp.defaultPrevented).toBe(false);
    expect(navigate).not.toHaveBeenCalled();

    // At the bottom edge: ArrowDown advances to the next page and syncs the left sidebar.
    setBottom(true);
    const bottomDown = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true });
    window.dispatchEvent(bottomDown);
    expect(bottomDown.defaultPrevented).toBe(true);
    expect(navigate).toHaveBeenCalledWith('/projects');
    expect(syncStep).toHaveBeenCalledWith(1, '/projects');
    expect(stepMenu).not.toHaveBeenCalled();

    // At the top edge: ArrowUp goes to the previous page and syncs the left sidebar.
    navigate.mockClear();
    syncStep.mockClear();
    setScroll(0, 100, 400);
    const topUp = new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true });
    window.dispatchEvent(topUp);
    expect(topUp.defaultPrevented).toBe(true);
    expect(navigate).toHaveBeenCalledWith('/contact');
    expect(syncStep).toHaveBeenCalledWith(-1, '/contact');
  });

  it('hands ArrowRight to the page and ArrowLeft back to the reel, with sidebar on the left', async () => {
    const { el, navigate, stepMenu, syncStep, focusReel } = await shell();
    const appHeader = el.querySelector('app-header')!;
    const sidebar = el.querySelector('.sidebar')!;
    setBottom(true);

    sidebar.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(stepMenu).toHaveBeenCalledWith(1);

    appHeader.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(document.activeElement).toBe(el.querySelector('main'));
    navigate.mockClear();
    syncStep.mockClear();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(navigate).toHaveBeenCalledWith('/projects');
    expect(syncStep).toHaveBeenCalledWith(1, '/projects');

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    expect(focusReel).toHaveBeenCalled();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(stepMenu).toHaveBeenCalledWith(1);
  });

  it('pulses on the first accepted wheel event at bottom and only turns on the next settled gesture', async () => {
    vi.useFakeTimers();
    const { pulse, navigate } = await shell();
    setBottom(true);

    window.dispatchEvent(new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true }));
    expect(pulse).toHaveBeenCalledTimes(1);
    expect(navigate).not.toHaveBeenCalled();

    vi.advanceTimersByTime(350);
    window.dispatchEvent(new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true }));
    expect(pulse).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith('/projects');
    vi.useRealTimers();
  });

  it('blocks left-owned wheel momentum on the page until the left zone is released', async () => {
    vi.useFakeTimers();
    const { pulse, navigate } = await shell();
    const uiState = TestBed.inject(UiStateService);
    setBottom(true);
    uiState.claimWheelZone('left');

    const blocked = new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true });
    window.dispatchEvent(blocked);
    expect(blocked.defaultPrevented).toBe(true);
    expect(pulse).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();

    // The header owns the left latch; it releases after 300ms of silence.
    vi.advanceTimersByTime(300);
    uiState.releaseWheelZone('left');
    expect(uiState.activeWheelZone()).toBeNull();

    window.dispatchEvent(new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true }));
    expect(pulse).toHaveBeenCalledTimes(1);
    expect(navigate).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it('keeps a right-owned wheel on the right when momentum retargets over the header', async () => {
    vi.useFakeTimers();
    const { el, pulse, navigate } = await shell();
    const uiState = TestBed.inject(UiStateService);
    setBottom(true);
    uiState.claimWheelZone('right');

    el.querySelector('app-header')!.dispatchEvent(
      new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true }),
    );
    expect(pulse).toHaveBeenCalledTimes(1);
    expect(navigate).not.toHaveBeenCalled();
    expect(uiState.activeWheelZone()).toBe('right');
    vi.useRealTimers();
  });

  it('holds the right zone across rapid wheel events until 300ms of silence', async () => {
    vi.useFakeTimers();
    const { pulse, navigate } = await shell();
    const uiState = TestBed.inject(UiStateService);
    setBottom(true);
    const wheel = () =>
      window.dispatchEvent(new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true }));

    wheel();
    expect(uiState.activeWheelZone()).toBe('right');
    vi.advanceTimersByTime(200);
    wheel();
    expect(uiState.activeWheelZone()).toBe('right');
    vi.advanceTimersByTime(200);
    expect(uiState.activeWheelZone()).toBe('right');
    vi.advanceTimersByTime(300);
    expect(uiState.activeWheelZone()).toBeNull();
    expect(pulse).toHaveBeenCalledTimes(1);
    expect(navigate).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it('pulses during touchmove before touchend', async () => {
    const { pulse, navigate } = await shell();
    setBottom(false);

    window.dispatchEvent(new TouchEvent('touchstart', {
      bubbles: true, cancelable: true,
      touches: [{ clientY: 200 } as Touch],
    }));
    window.dispatchEvent(new TouchEvent('touchmove', {
      bubbles: true, cancelable: true,
      touches: [{ clientY: 180 } as Touch],
    }));
    expect(pulse).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new TouchEvent('touchend', {
      bubbles: true, cancelable: true,
      changedTouches: [{ clientY: 170 } as Touch],
    }));
    expect(pulse).toHaveBeenCalledTimes(1);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('ignores defaultPrevented wheel and touch events', async () => {
    vi.useFakeTimers();
    const { pulse, navigate } = await shell();
    setBottom(true);

    const wheel = new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true });
    wheel.preventDefault();
    window.dispatchEvent(wheel);

    const touchStart = new TouchEvent('touchstart', {
      bubbles: true, cancelable: true,
      touches: [{ clientY: 200 } as Touch],
    });
    touchStart.preventDefault();
    window.dispatchEvent(touchStart);

    const touchMove = new TouchEvent('touchmove', {
      bubbles: true, cancelable: true,
      touches: [{ clientY: 150 } as Touch],
    });
    touchMove.preventDefault();
    window.dispatchEvent(touchMove);

    const touchEnd = new TouchEvent('touchend', {
      bubbles: true, cancelable: true,
      changedTouches: [{ clientY: 120 } as Touch],
    });
    touchEnd.preventDefault();
    window.dispatchEvent(touchEnd);

    vi.advanceTimersByTime(350);
    expect(pulse).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});
