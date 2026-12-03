import {
  Component,
  PLATFORM_ID,
  Renderer2,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  ElementRef,
  viewChild,
} from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { cloudinarySrcset, cloudinaryUrl } from '../../../core/utils/cloudinary';

/** Horizontal travel, in px, that counts as a swipe in the lightbox. */
const SWIPE_DISTANCE = 50;

const AUTO_PLAY_DELAY = 5500;

@Component({
  selector: 'app-carousel',
  host: {
    '(document:keydown.escape)': 'onEscape()',
    '(document:keydown.arrowRight)': 'onArrowKey(1)',
    '(document:keydown.arrowLeft)': 'onArrowKey(-1)',
  },
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css',
})
export class CarouselComponent {
  photoUrls = input.required<string[]>();
  projectName = input.required<string>();
  /** `eager` for a carousel above the fold (project page), `lazy` in card grids. */
  loading = input<'lazy' | 'eager'>('lazy');
  /** False inside project cards: the image then belongs to the card's link, not a lightbox. */
  fullscreen = input(true);
  /** Rendered width of the image for `srcset`, e.g. `(max-width: 700px) 100vw, 400px`. */
  sizes = input('100vw');

  /** Resized Cloudinary sources; other hosts are served as they are. */
  readonly sources = computed(() =>
    this.photoUrls().map((url) => ({
      src: cloudinaryUrl(url, 1200),
      thumb: cloudinaryUrl(url, 320),
      srcset: cloudinarySrcset(url),
      full: cloudinaryUrl(url),
    })),
  );

  readonly carouselImage = viewChild<ElementRef<HTMLImageElement>>('carouselImage');
  readonly lightbox = viewChild<ElementRef<HTMLElement>>('lightbox');

  private readonly renderer = inject(Renderer2);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** Emits the raw photo URL whenever the active screenshot changes. */
  activeUrlChange = output<string | null>();

  currentImageIndex = signal(0);
  isHovered = signal(false);
  isFullscreen = signal(false);

  private readonly resetOnPhotoChange = effect(() => {
    const urls = this.photoUrls();
    this.currentImageIndex.set(0);
    this.activeUrlChange.emit(urls[0] ?? null);
  });

  private readonly emitActiveUrl = effect(() => {
    const urls = this.photoUrls();
    const idx = this.currentImageIndex();
    this.activeUrlChange.emit(urls[idx] ?? urls[0] ?? null);
  });

  private readonly teleportLightbox = effect(() => {
    if (!this.isBrowser || !this.isFullscreen()) return;
    const el = this.lightbox()?.nativeElement;
    if (el) this.renderer.appendChild(this.document.body, el);
  });

  private readonly autoPlay = effect((onCleanup) => {
    if (!this.isBrowser || this.photoUrls().length <= 1) return;
    const interval = setInterval(() => {
      if (!this.isHovered() && !this.isFullscreen()) this.nextImage();
    }, AUTO_PLAY_DELAY);
    onCleanup(() => clearInterval(interval));
  });

  openFullscreen(): void {
    if (this.fullscreen()) this.isFullscreen.set(true);
  }

  private swipeStartX: number | null = null;
  private swiped = false;

  onSwipeStart(event: PointerEvent): void {
    this.swipeStartX = event.isPrimary ? event.clientX : null;
    this.swiped = false;
  }

  onSwipeEnd(event: PointerEvent): void {
    if (this.swipeStartX === null || this.photoUrls().length <= 1) return;
    const dx = event.clientX - this.swipeStartX;
    this.swipeStartX = null;
    if (Math.abs(dx) < SWIPE_DISTANCE) return;
    this.swiped = true;
    if (dx < 0) this.nextImage();
    else this.previousImage();
  }

  onLightboxClick(): void {
    if (this.swiped) this.swiped = false;
    else this.closeFullscreen();
  }

  closeFullscreen(): void {
    this.isFullscreen.set(false);
  }

  onEscape(): void {
    this.closeFullscreen();
  }

  onArrowKey(delta: 1 | -1): void {
    if (!this.isFullscreen() || this.photoUrls().length <= 1) return;
    this.goToImage(this.currentImageIndex() + delta);
  }

  onHover(): void {
    this.isHovered.set(true);
  }

  onLeave(): void {
    this.isHovered.set(false);
  }

  nextImage(): void {
    this.goToImage(this.currentImageIndex() + 1);
  }

  previousImage(): void {
    this.goToImage(this.currentImageIndex() - 1);
  }

  goToLabel(index: number): string {
    return $localize`:Carousel go to image@@carouselGoToImage:Go to image ${index + 1}:INTERPOLATION:`;
  }

  /** Show the image at `index`, wrapping around at both ends, with a crisp geometric wipe. */
  goToImage(index: number): void {
    const count = this.photoUrls().length;
    if (count === 0) return;
    const target = ((index % count) + count) % count;
    this.currentImageIndex.set(target);
  }
}
