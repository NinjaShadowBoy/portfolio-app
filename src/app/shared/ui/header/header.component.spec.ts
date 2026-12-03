import { Mock } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LOCALE_ID, signal } from '@angular/core';
import { provideRouter, Router } from '@angular/router';

import { HeaderComponent } from './header.component';
import { AuthService } from '../../../core/services/auth.service';
import { IdentityService } from '../../../core/services/identity.service';
import { ThemeService } from '../../../core/services/theme.service';
import { UiStateService } from '../../../core/services/ui-state.service';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let component: HeaderComponent;
  let isAuthenticated: ReturnType<typeof signal<boolean>>;
  let isAdmin: ReturnType<typeof signal<boolean>>;
  let auth: { logout: Mock };

  async function setup(locale: string): Promise<void> {
    isAuthenticated = signal(false);
    isAdmin = signal(false);
    auth = { logout: vi.fn().mockName('logout') };
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        { provide: LOCALE_ID, useValue: locale },
        {
          provide: AuthService,
          useValue: { ...auth, isAuthenticated, isAdmin, user: signal({ name: 'Ann', email: 'ann@example.com' }) },
        },
        { provide: IdentityService, useValue: { identity: signal(null) } },
        { provide: ThemeService, useValue: { currentTheme: signal('light'), toggleTheme: () => {} } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  function host(): HTMLElement {
    return fixture.nativeElement as HTMLElement;
  }

  function navigation(): HTMLElement {
    return host().querySelector<HTMLElement>('.navigation')!;
  }

  function blade(slot: number): HTMLElement | null {
    return host().querySelector<HTMLElement>(`.menu-wheel [data-reel-slot="${slot}"]`);
  }

  function press(key: string, target: Element, init: KeyboardEventInit = {}): KeyboardEvent {
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init });
    target.dispatchEvent(event);
    return event;
  }

  function touch(type: string, y: number, target = navigation()): TouchEvent {
    const event = new Event(type, { bubbles: true, cancelable: true }) as TouchEvent;
    Object.defineProperty(event, 'changedTouches', { value: [{ clientY: y }] });
    target.dispatchEvent(event);
    return event;
  }

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.documentElement.style.overflow = '';
  });

  it('offers French from the English build and maps the current page under /fr', async () => {
    await setup('en');
    expect(component.langLabel).toBe('FR');
    expect(component.languageUrl('/projects/1')).toBe('/fr/projects/1');
    expect(component.languageUrl('/')).toBe('/fr/');
  });

  it('offers English from the French build at the root, dropping any /en prefix', async () => {
    await setup('fr');
    expect(component.langLabel).toBe('EN');
    expect(component.languageUrl('/projects/1')).toBe('/projects/1');
    expect(component.languageUrl('/en/about')).toBe('/about');
    expect(component.languageUrl('/en')).toBe('/');
  });

  it('suggests the other language only when the browser prefers it', async () => {
    await setup('en');
    expect(component.prefersOtherLanguage(['fr-FR', 'en-US'])).toBe(true);
    expect(component.prefersOtherLanguage(['de-DE', 'fr'])).toBe(true);
    expect(component.prefersOtherLanguage(['en-GB', 'fr'])).toBe(false);
    expect(component.prefersOtherLanguage(['de-DE'])).toBe(false);
    expect(component.prefersOtherLanguage([])).toBe(false);
  });

  it('shows the header language button only when suggested', async () => {
    // jsdom's browser language is en-US, so the English build suggests nothing at first.
    await setup('en');
    const controls = () => host().querySelector('.mobile-nav-controls')!;
    expect(controls().querySelector('.lang-suggest')).toBeNull();

    component.suggestLanguage.set(true);
    fixture.detectChanges();
    expect(controls().querySelector('.lang-suggest')?.getAttribute('aria-label')).toBe('Switch to French');
    expect(controls().querySelector('.lang-suggest [lang="fr"]')?.textContent?.trim()).toBe('FR');
  });

  it('links every public section in both the desktop strip and the mobile menu', async () => {
    await setup('en');
    // Repeated slots are expected on an endless strip, so count unique hrefs.
    const hrefs = (selector: string) =>
      new Set([...host().querySelectorAll<HTMLAnchorElement>(`${selector} a[href]`)].map((a) => a.getAttribute('href')));
    expect(hrefs('.menu-wheel')).toEqual(new Set(['/home', '/projects', '/publications', '/about', '/contact']));
    expect(hrefs('.mobile-nav')).toEqual(new Set(['/home', '/projects', '/publications', '/about', '/contact']));
  });

  it('leaves login to the footer, and shows profile and admin links for an admin', async () => {
    await setup('en');
    const wheel = () => host().querySelector('.menu-wheel')!;
    const utilities = () => host().querySelector('.desktop-nav')!;

    expect(wheel().querySelector('a[href="/login"]')).toBeNull();
    expect(wheel().querySelector('a[href="/tools"]')).toBeNull();
    expect(wheel().querySelector('a[href="/admin"]')).toBeNull();
    expect(utilities().querySelector('a[href="/login"]')).toBeNull();

    isAuthenticated.set(true);
    isAdmin.set(true);
    fixture.detectChanges();

    expect(utilities().querySelector('.user-name')?.textContent).toContain('Ann');
    expect(wheel().querySelector('a[href="/admin"]')).toBeTruthy();
    expect(component.items().map((item) => item.link)).toContain('/admin');
  });

  it('toggles the mobile menu and locks page scrolling while it is open', async () => {
    await setup('en');
    const hamburger = host().querySelector<HTMLButtonElement>('.hamburger')!;
    const sidebar = host().querySelector<HTMLElement>('.sidebar')!;
    const backdrop = host().querySelector<HTMLElement>('.backdrop')!;

    expect(sidebar.hasAttribute('inert')).toBe(true);

    hamburger.click();
    fixture.detectChanges();
    expect(hamburger.getAttribute('aria-expanded')).toBe('true');
    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(sidebar.classList).toContain('open');
    expect(backdrop.classList).toContain('open');
    expect(sidebar.hasAttribute('inert')).toBe(false);

    hamburger.click();
    fixture.detectChanges();
    expect(hamburger.getAttribute('aria-expanded')).toBe('false');
    expect(document.documentElement.style.overflow).toBe('');
    // The drawer stays in the DOM so closing only flips classes.
    expect(host().querySelector('.sidebar')).toBe(sidebar);
    expect(host().querySelector('.backdrop')).toBe(backdrop);
  });

  it('closes on Escape and gives focus back to the hamburger', async () => {
    await setup('en');
    const hamburger = host().querySelector<HTMLButtonElement>('.hamburger')!;
    // jsdom renders at desktop width, where the hamburger is display:none and cannot take focus.
    hamburger.style.display = 'inline-flex';
    hamburger.parentElement!.style.display = 'flex';

    hamburger.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.activeElement).toBe(host().querySelector('.sidebar .close-btn'));

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(component.isMenuOpen()).toBe(false);
    expect(document.documentElement.style.overflow).toBe('');
    expect(document.activeElement).toBe(hamburger);
  });

  it('puts the nav links first and CV, language and theme in one row after them', async () => {
    await setup('en');
    const sidebar = host().querySelector<HTMLElement>('.sidebar')!;
    const nav = sidebar.querySelector('.mobile-nav')!;
    const settings = sidebar.querySelector('.drawer-settings')!;

    expect(nav.querySelectorAll('a.drawer-link').length).toBe(5);
    expect(nav.compareDocumentPosition(settings) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(settings.querySelector('app-cv-menu')).toBeTruthy();
    expect(settings.querySelector('.lang-toggle')?.textContent?.trim()).toBe('Français');
    expect(settings.querySelector('.theme-toggle')).toBeTruthy();
  });

  it('keeps Tab and Shift+Tab inside the open drawer', async () => {
    await setup('en');
    host().querySelector<HTMLButtonElement>('.hamburger')!.click();
    fixture.detectChanges();
    const sidebar = host().querySelector<HTMLElement>('.sidebar')!;
    const close = sidebar.querySelector<HTMLButtonElement>('.close-btn')!;
    const theme = sidebar.querySelector<HTMLButtonElement>('.drawer-settings .theme-toggle')!;
    // jsdom gives no client rects; the drawer's focusables are visible in a browser.
    for (const el of sidebar.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')) {
      vi.spyOn(el, 'getClientRects').mockReturnValue([el] as unknown as DOMRectList);
    }
    const tab = (shiftKey: boolean) => {
      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true });
      document.activeElement!.dispatchEvent(event);
      return event.defaultPrevented;
    };

    theme.focus();
    expect(tab(false)).toBe(true);
    expect(document.activeElement).toBe(close);

    expect(tab(true)).toBe(true);
    expect(document.activeElement).toBe(theme);

    // In the middle of the drawer the browser moves focus as usual.
    sidebar.querySelector<HTMLAnchorElement>('a.drawer-link')!.focus();
    expect(tab(false)).toBe(false);
  });

  it('closes on any navigation, such as browser back while it is open', async () => {
    await setup('en');
    host().querySelector<HTMLButtonElement>('.hamburger')!.click();
    fixture.detectChanges();
    expect(component.isMenuOpen()).toBe(true);

    await TestBed.inject(Router).navigateByUrl('/about');
    fixture.detectChanges();
    expect(component.isMenuOpen()).toBe(false);
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('closes when the backdrop is tapped', async () => {
    await setup('en');
    host().querySelector<HTMLButtonElement>('.hamburger')!.click();
    fixture.detectChanges();

    host().querySelector<HTMLElement>('.backdrop')!.click();
    fixture.detectChanges();
    expect(component.isMenuOpen()).toBe(false);
  });

  it('leaves arrow keys to the pointer-aware app shell and exposes reel focus', async () => {
    await setup('en');
    for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']) {
      expect(press(key, navigation()).defaultPrevented).toBe(false);
    }
    expect(component.menuPosition()).toBe(0);

    component.stepMenu(1);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.menuPosition()).toBe(1);
    const activeLink = blade(1)!.querySelector<HTMLAnchorElement>('a')!;
    expect(document.activeElement).toBe(activeLink);

    activeLink.blur();
    component.focusReel();
    expect(document.activeElement).toBe(activeLink);
  });

  it('centres a larger active blade and drives its neighbours from the offset', async () => {
    await setup('en');
    const active = host().querySelector<HTMLElement>('.menu-wheel .nav-blade.active')!;
    const neighbour = blade(1)!;
    expect(active.getAttribute('data-reel-slot')).toBe('0');
    expect(active.style.getPropertyValue('--menu-offset').trim()).toBe('0');
    expect(neighbour.style.getPropertyValue('--menu-offset').trim()).toBe('1');
    expect(Number(active.style.getPropertyValue('--reel-scale'))).toBeGreaterThan(
      Number(neighbour.style.getPropertyValue('--reel-scale')),
    );
    expect(neighbour.classList.contains('active')).toBe(false);
    expect(active.style.getPropertyValue('--reel-opacity').trim()).toBe('1');
    expect(neighbour.style.getPropertyValue('--reel-opacity').trim()).toBe('1');
    expect(active.style.transform).toBe(component.bladeTransform(0));
    expect(neighbour.style.transform).toBe(component.bladeTransform(1));
    expect(active.style.opacity).toBe('1');
  });

  it('keeps near slots fully opaque and fades only beyond offset 2', async () => {
    await setup('en');
    expect(component.reelOpacity(0)).toBe(1);
    expect(component.reelOpacity(1)).toBe(1);
    expect(component.reelOpacity(2)).toBe(1);
    expect(component.reelOpacity(-2)).toBe(1);
    expect(component.reelOpacity(3)).toBeCloseTo(0.75);
    expect(component.reelOpacity(4)).toBeCloseTo(0.5);
  });

  it('returns concrete blade transforms that change with offset', async () => {
    await setup('en');
    expect(component.bladeTransform(0)).toBe('translateY(0px) rotateX(0deg) rotateY(0deg) scale(1)');
    const one = component.bladeTransform(1);
    expect(one).toContain('translateY(48px) rotateX(-15deg) rotateY(-10deg) scale(');
    expect(Number(one.match(/scale\(([^)]+)\)/)?.[1])).toBeCloseTo(0.88, 5);
    const minusTwo = component.bladeTransform(-2);
    expect(minusTwo).toContain('translateY(-96px) rotateX(30deg) rotateY(20deg) scale(');
    expect(Number(minusTwo.match(/scale\(([^)]+)\)/)?.[1])).toBeCloseTo(0.76, 5);
    expect(component.bladeTransform(2)).not.toBe(component.bladeTransform(3));
  });

  it('steps down past Contact into another Home without wrapping', async () => {
    await setup('en');
    const router = TestBed.inject(Router);
    component.menuPosition.set(4);
    fixture.detectChanges();

    component.stepMenu(1);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.menuPosition()).toBe(5);
    expect(router.url).toBe('/home');
    expect(blade(5)?.querySelector('a[href="/home"]')).toBeTruthy();
    for (const slot of component.slots()) expect(component.menuOffset(slot)).toBe(slot - component.menuPosition());
    expect(component.menuOffset(0)).toBe(-5);
    expect(component.menuOffset(10)).toBe(5);
  });

  it('steps up above Home into another Contact without wrapping', async () => {
    await setup('en');
    const router = TestBed.inject(Router);
    expect(component.menuPosition()).toBe(0);

    component.stepMenu(-1);
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.menuPosition()).toBe(-1);
    expect(router.url).toBe('/contact');
    expect(blade(-1)?.querySelector('a[href="/contact"]')).toBeTruthy();
    for (const slot of component.slots()) expect(component.menuOffset(slot)).toBe(slot - component.menuPosition());
    // The original Contact copy is now five slots below.
    expect(component.menuOffset(4)).toBe(5);
  });

  it('jumps to the nearest absolute slot with Home and End', async () => {
    await setup('en');
    const router = TestBed.inject(Router);
    component.menuPosition.set(4);
    fixture.detectChanges();
    expect(component.menuPosition()).toBe(4);

    expect(press('Home', navigation()).defaultPrevented).toBe(true);
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.menuPosition()).toBe(5);
    expect(router.url).toBe('/home');

    expect(press('End', navigation()).defaultPrevented).toBe(true);
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.menuPosition()).toBe(4);
    expect(router.url).toBe('/contact');
  });

  it('ignores Home and End from text fields and with modifier keys', async () => {
    await setup('en');
    const input = document.createElement('input');
    navigation().appendChild(input);
    expect(press('Home', input).defaultPrevented).toBe(false);
    for (const init of [{ altKey: true }, { ctrlKey: true }, { metaKey: true }]) {
      expect(press('End', navigation(), init).defaultPrevented).toBe(false);
    }
    expect(press('Enter', navigation()).defaultPrevented).toBe(false);
    expect(component.menuPosition()).toBe(0);
  });

  it('treats one continuous wheel gesture as a single step and stops propagation', async () => {
    await setup('en');
    vi.useFakeTimers();
    const step = vi.spyOn(component, 'stepMenu');
    const outer = vi.fn();
    host().addEventListener('wheel', outer);
    const wheel = (deltaY: number, init: WheelEventInit = {}) => {
      const event = new WheelEvent('wheel', { deltaY, bubbles: true, cancelable: true, ...init });
      navigation().dispatchEvent(event);
      return event;
    };

    for (let i = 0; i < 5; i++) expect(wheel(120).defaultPrevented).toBe(true);
    expect(step).toHaveBeenCalledTimes(1);
    expect(step).toHaveBeenCalledWith(1);
    expect(outer).not.toHaveBeenCalled();

    vi.advanceTimersByTime(300);
    expect(wheel(120).defaultPrevented).toBe(true);
    expect(step).toHaveBeenCalledTimes(2);
    expect(step).toHaveBeenLastCalledWith(1);

    const ctrlWheel = wheel(120, { ctrlKey: true });
    expect(ctrlWheel.defaultPrevented).toBe(false);
    expect(step).toHaveBeenCalledTimes(2);
    expect(outer).toHaveBeenCalledTimes(1);
    host().removeEventListener('wheel', outer);
  });

  it('lets a right-owned wheel gesture bubble to the shell instead of stepping the rail', async () => {
    await setup('en');
    vi.useFakeTimers();
    const uiState = TestBed.inject(UiStateService);
    const step = vi.spyOn(component, 'stepMenu');
    const outer = vi.fn();
    host().addEventListener('wheel', outer);
    const wheel = () => {
      const event = new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true });
      navigation().dispatchEvent(event);
      return event;
    };

    uiState.claimWheelZone('right');
    expect(wheel().defaultPrevented).toBe(false);
    expect(outer).toHaveBeenCalledTimes(1);
    expect(step).not.toHaveBeenCalled();

    uiState.releaseWheelZone('right');
    expect(wheel().defaultPrevented).toBe(true);
    expect(outer).toHaveBeenCalledTimes(1);
    expect(step).toHaveBeenCalledTimes(1);
    expect(step).toHaveBeenCalledWith(1);
    host().removeEventListener('wheel', outer);
  });

  it('owns the left wheel zone until 300ms of silence, resetting the latch on each event', async () => {
    await setup('en');
    vi.useFakeTimers();
    const uiState = TestBed.inject(UiStateService);
    vi.spyOn(component, 'stepMenu');
    const wheel = () => navigation().dispatchEvent(new WheelEvent('wheel', { deltaY: 120, bubbles: true, cancelable: true }));

    expect(uiState.activeWheelZone()).toBeNull();
    wheel();
    wheel();
    expect(uiState.activeWheelZone()).toBe('left');

    vi.advanceTimersByTime(200);
    wheel();
    vi.advanceTimersByTime(200);
    expect(uiState.activeWheelZone()).toBe('left');

    vi.advanceTimersByTime(100);
    expect(uiState.activeWheelZone()).toBeNull();
  });

  it('steps once on first touchmove past threshold, not on touchend', async () => {
    await setup('en');
    const step = vi.spyOn(component, 'stepMenu');
    const outer = vi.fn();
    host().addEventListener('touchmove', outer);

    touch('touchstart', 300);
    const stepMove = touch('touchmove', 200);
    expect(stepMove.defaultPrevented).toBe(true);
    expect(step).toHaveBeenCalledTimes(1);
    expect(step).toHaveBeenCalledWith(1);
    expect(outer).not.toHaveBeenCalled();

    touch('touchend', 100);
    expect(step).toHaveBeenCalledTimes(1);

    touch('touchstart', 200);
    const upMove = touch('touchmove', 260);
    expect(upMove.defaultPrevented).toBe(true);
    expect(step).toHaveBeenCalledTimes(2);
    expect(step).toHaveBeenLastCalledWith(-1);
    touch('touchend', 300);
    expect(step).toHaveBeenCalledTimes(2);

    touch('touchstart', 200);
    const smallMove = touch('touchmove', 220);
    expect(smallMove.defaultPrevented).toBe(false);
    touch('touchend', 220);
    expect(step).toHaveBeenCalledTimes(2);
    host().removeEventListener('touchmove', outer);
  });

  it('syncs the rail on NavigationEnd and syncStep without breaking unwrapped stepTo', async () => {
    await setup('en');
    const router = TestBed.inject(Router);

    component.stepMenu(1);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.menuPosition()).toBe(1);

    // External navigation (e.g. page CTA, arrow turn, browser back) keeps the left rail in sync.
    await router.navigateByUrl('/publications');
    fixture.detectChanges();
    expect(component.menuPosition()).toBe(2);

    // Directional syncStep past Contact rolls smoothly to the next Home copy (slot 5).
    component.menuPosition.set(4);
    component.syncStep(1, '/home');
    expect(component.menuPosition()).toBe(5);
    await router.navigateByUrl('/home');
    fixture.detectChanges();
    expect(component.menuPosition()).toBe(5);

    const link = blade(3)?.querySelector<HTMLAnchorElement>('a[href="/about"]');
    expect(link).toBeTruthy();
    link!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.url).toBe('/about');
    expect(component.menuPosition()).toBe(3);
  });

  it('clicking a non-centred blade centres it immediately and navigates', async () => {
    await setup('en');
    component.menuPosition.set(0);
    fixture.detectChanges();
    const link = blade(2)?.querySelector<HTMLAnchorElement>('a[href="/publications"]');
    expect(link).toBeTruthy();
    link!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/publications');
    expect(component.menuPosition()).toBe(2);
    expect(blade(0)?.style.zIndex).toBe('98');
    expect(blade(2)?.style.zIndex).toBe('100');
    expect(blade(5)?.classList.contains('distant')).toBe(false);
    expect(blade(7)?.classList.contains('distant')).toBe(true);
  });

  it('switches between Console rail and Classic horizontal navigation via the UI toggle', async () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    await setup('en');
    expect(host().querySelector('.menu-wheel')).toBeTruthy();
    const toggle = host().querySelector<HTMLButtonElement>('.desktop-nav .ui-version-toggle')!;
    expect(toggle.textContent?.trim()).toBe('Classic UI');

    toggle.click();
    fixture.detectChanges();
    expect(host().querySelector('.menu-wheel')).toBeNull();
    expect(host().querySelectorAll('.desktop-nav a[href]').length).toBeGreaterThanOrEqual(5);
    expect(toggle.textContent?.trim()).toBe('New UI');

    // Reset back to console so subsequent tests start clean.
    toggle.click();
    fixture.detectChanges();
    expect(host().querySelector('.menu-wheel')).toBeTruthy();
  });

  it('emits a menu-step window event with index, delta and position', async () => {
    await setup('en');
    const steps: Array<{ index: number; delta: number; position: number }> = [];
    const listener = (event: Event) => steps.push((event as CustomEvent<typeof steps[number]>).detail);
    window.addEventListener('menu-step', listener);
    try {
      component.stepMenu(1);
      component.stepMenu(-1);
      expect(steps).toEqual([
        { index: 1, delta: 1, position: 1 },
        { index: 0, delta: -1, position: 0 },
      ]);
    } finally {
      window.removeEventListener('menu-step', listener);
    }
  });
});
