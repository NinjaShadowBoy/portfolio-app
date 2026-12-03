import { TestBed } from '@angular/core/testing';
import { UiVersionService } from './ui-version.service';

describe('UiVersionService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-ui');
    document.documentElement.classList.remove('ui-morphing', 'ui-morph-to-console', 'ui-morph-to-classic');
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    localStorage.clear();
    document.documentElement.removeAttribute('data-ui');
    document.documentElement.classList.remove('ui-morphing', 'ui-morph-to-console', 'ui-morph-to-classic');
  });

  it('defaults to console UI and sets data-ui on documentElement', () => {
    const service = TestBed.inject(UiVersionService);
    expect(service.version()).toBe('console');
    expect(service.isConsole()).toBe(true);
    expect(service.isClassic()).toBe(false);
    expect(document.documentElement.getAttribute('data-ui')).toBe('console');
  });

  it('restores a persisted classic preference from localStorage', () => {
    localStorage.setItem('portfolio-ui-version', 'classic');
    const service = TestBed.inject(UiVersionService);
    expect(service.version()).toBe('classic');
    expect(service.isClassic()).toBe(true);
    expect(document.documentElement.getAttribute('data-ui')).toBe('classic');
  });

  it('swaps immediately when prefers-reduced-motion is active', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    const service = TestBed.inject(UiVersionService);

    service.toggle();
    expect(service.version()).toBe('classic');
    expect(service.isTransitioning()).toBe(false);
    expect(document.documentElement.getAttribute('data-ui')).toBe('classic');

    service.toggle();
    expect(service.version()).toBe('console');
  });

  it('runs the fallback curtain when startViewTransition is unavailable', () => {
    vi.useFakeTimers();
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: false } as MediaQueryList);
    const service = TestBed.inject(UiVersionService);

    service.toggle({ x: 100, y: 120 });
    expect(service.isTransitioning()).toBe(true);
    expect(service.usesFallbackCurtain()).toBe(true);
    expect(service.version()).toBe('console');

    vi.advanceTimersByTime(380);
    expect(service.version()).toBe('classic');
    expect(document.documentElement.getAttribute('data-ui')).toBe('classic');

    vi.advanceTimersByTime(460);
    expect(service.isTransitioning()).toBe(false);
    expect(document.documentElement.classList.contains('ui-morphing')).toBe(false);
  });
});
