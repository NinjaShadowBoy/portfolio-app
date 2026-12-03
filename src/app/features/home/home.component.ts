import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectDataService } from '../../core/services/project-data.service';
import { DARK_LOGOS, TechnologiesService, Technology } from '../../core/services/technologies.service';
import { UiVersionService } from '../../core/services/ui-version.service';
import { cloudinarySrcset, cloudinaryUrl } from '../../core/utils/cloudinary';
import { ProjectCardComponent } from '../../shared/ui/project-card/project-card.component';

const FEATURED_ON_HOME = 4;

interface Pillar {
  tech: Technology[];
  radius: number;
  offset: number;
}

interface StoryFact {
  label: string;
  value: string;
}

interface StoryChapter {
  id: string;
  shortTitle: string;
  when: string;
  title: string;
  summary: string;
  facts: readonly StoryFact[];
  link: string;
  linkLabel: string;
}

@Component({
  selector: 'app-home',
  imports: [NgTemplateOutlet, RouterLink, ProjectCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  host: {
    '[class.ui-console]': 'uiVersion.isConsole()',
    '[class.ui-classic]': 'uiVersion.isClassic()',
  },
})
export class HomeComponent {
  private readonly document = inject(DOCUMENT);
  private projectService = inject(ProjectDataService);
  private techService = inject(TechnologiesService);
  readonly uiVersion = inject(UiVersionService);
  private arsenal = viewChild.required<ElementRef<HTMLElement>>('arsenal');

  /** The first featured projects in display order; the rest are on /projects. */
  readonly featuredProjects = computed(() =>
    this.projectService.featuredProjects().slice(0, FEATURED_ON_HOME),
  );

  /** False while the rings are off-screen, so their animation is paused. */
  readonly arsenalVisible = signal(true);

  /** Active Story Mode chapter (one focused beat at a time). */
  readonly activeChapterIndex = signal(2);

  /** Active featured project index in the Cinema Stage Select. */
  readonly activeProjectIndex = signal(0);

  /** True while hovering or focusing a featured project, shifting the full-page atmosphere. */
  readonly atmosphereActive = signal(false);

  /** Tracks project image URLs that failed to load so we show a clean geometric monogram. */
  readonly failedProjectImages = signal<ReadonlySet<string>>(new Set());

  readonly chapters: readonly StoryChapter[] = [
    {
      id: 'yaounde',
      shortTitle: $localize`:Story node Yaounde@@homeStoryNodeYaounde:Yaoundé`,
      when: $localize`:Story dates Yaounde@@homeStoryDatesYaounde:2022 – 2026`,
      title: $localize`:Story title Yaounde@@homeStoryTitleYaounde:Saint Jean Ingénieur, Yaoundé`,
      summary: $localize`:Story summary Yaounde@@homeStorySummaryYaounde:Four years of computer and information systems engineering, finishing top of my class every year (17.99/20) while building full-stack and microservices systems.`,
      facts: [
        {
          label: $localize`:Story fact label rank@@homeFactLabelRank:Standing`,
          value: $localize`:Story fact value rank@@homeFactValueRank:Top of class · 17.99 / 20`,
        },
        {
          label: $localize`:Story fact label focus@@homeFactLabelFocus:Focus`,
          value: $localize`:Story fact value focus@@homeFactValueFocus:Full-stack & Microservices`,
        },
      ],
      link: '/about',
      linkLabel: $localize`:Story link about@@homeStoryLinkAbout:Read full dossier`,
    },
    {
      id: 'ensimag',
      shortTitle: $localize`:Story node Ensimag@@homeStoryNodeEnsimag:Ensimag`,
      when: $localize`:Story dates Ensimag@@homeStoryDatesEnsimag:2026 – 2027 · Grenoble`,
      title: $localize`:Story title Ensimag@@homeStoryTitleEnsimag:Grenoble INP – Ensimag`,
      summary: $localize`:Story summary Ensimag@@homeStorySummaryEnsimag:Final-year exchange in information systems engineering, sharpening distributed architecture, Linux systems foundations, and applied AI engineering.`,
      facts: [
        {
          label: $localize`:Story fact label campus@@homeFactLabelCampus:School`,
          value: $localize`:Story fact value campus@@homeFactValueCampus:Grenoble INP – Ensimag`,
        },
        {
          label: $localize`:Story fact label track@@homeFactLabelTrack:Track`,
          value: $localize`:Story fact value track@@homeFactValueTrack:Information Systems & AI`,
        },
      ],
      link: '/about',
      linkLabel: $localize`:Story link about2@@homeStoryLinkAbout2:Explore background`,
    },
    {
      id: 'twmicronics',
      shortTitle: $localize`:Story node TWMicronics@@homeStoryNodeTWM:TWMicronics`,
      when: $localize`:Home internship dates@@homeInternshipDates:May - Sep 2026`,
      title: $localize`:Home internship title@@homeInternshipTitle:Software engineering intern, TWMicronics`,
      summary: $localize`:Home internship summary@@homeInternshipSummary:Wrote the decision record for rewriting the MAYA multi-tenant ERP in Go and Nuxt, rebuilt its CRM modules, and built the RAG pipeline behind its chatbot.`,
      facts: [
        {
          label: $localize`:Story fact label system@@homeFactLabelSystem:System`,
          value: $localize`:Story fact value system@@homeFactValueSystem:MAYA Multi-Tenant ERP`,
        },
        {
          label: $localize`:Story fact label stack@@homeFactLabelStack:Stack`,
          value: $localize`:Story fact value stack@@homeFactValueStack:Go · Nuxt · RAG Pipeline`,
        },
      ],
      link: '/about',
      linkLabel: $localize`:Home internship link@@homeInternshipLink:More on the About page`,
    },
    {
      id: 'cerc',
      shortTitle: $localize`:Story node CERC@@homeStoryNodeCerc:CERC 2026`,
      when: $localize`:Home papers dates@@homePapersDates:Oct 2026, ATU Galway`,
      title: $localize`:Home papers title@@homePapersTitle:Three papers at CERC 2026`,
      summary: $localize`:Home papers summary@@homePapersSummary:Co-author of three papers on speech translation and recognition for low-resource African languages.`,
      facts: [
        {
          label: $localize`:Story fact label venue@@homeFactLabelVenue:Venue`,
          value: $localize`:Story fact value venue@@homeFactValueVenue:ATU Galway, Ireland`,
        },
        {
          label: $localize`:Story fact label output@@homeFactLabelOutput:Research`,
          value: $localize`:Story fact value output@@homeFactValueOutput:3 Co-Authored Papers`,
        },
      ],
      link: '/publications',
      linkLabel: $localize`:Home papers link@@homePapersLink:Read the papers`,
    },
  ];

  readonly activeChapter = computed(
    () => this.chapters[this.activeChapterIndex()] ?? this.chapters[0],
  );

  readonly activeFeaturedProject = computed(() => {
    const list = this.featuredProjects();
    if (list.length === 0) return null;
    return list[Math.min(this.activeProjectIndex(), list.length - 1)];
  });

  readonly activeFeaturedMedia = computed(() => {
    const first = this.activeFeaturedProject()?.photoUrls?.[0];
    if (!first) return null;
    return {
      src: cloudinaryUrl(first, 1200),
      srcset: cloudinarySrcset(first),
    };
  });

  readonly atmosphereUrl = computed<string | null>(() => {
    const media = this.activeFeaturedMedia();
    if (!media || this.failedProjectImages().has(media.src)) return null;
    return media.src;
  });

  readonly atmosphereImage = computed(() => {
    const url = this.atmosphereUrl();
    return url ? `url("${url.replace(/"/g, '\\"')}")` : 'none';
  });

  readonly server = this.pillar(['Spring Boot', 'Gin', 'PostgreSQL', 'MySQL', 'Docker'], 18);
  readonly browser = this.pillar(['Angular', 'Nuxt', 'TypeScript', 'Playwright'], 28);
  readonly phone = this.pillar(['Expo React Native', 'Jetpack Compose'], 42);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(([entry]) =>
        this.arsenalVisible.set(entry.isIntersecting),
      );
      observer.observe(this.arsenal().nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  selectChapter(index: number): void {
    const bounded = ((index % this.chapters.length) + this.chapters.length) % this.chapters.length;
    this.activeChapterIndex.set(bounded);
    this.pulseBackground();
  }

  stepChapter(delta: number): void {
    this.selectChapter(this.activeChapterIndex() + delta);
  }

  selectFeaturedProject(index: number): void {
    this.atmosphereActive.set(true);
    if (index === this.activeProjectIndex()) return;
    this.activeProjectIndex.set(index);
    this.pulseBackground();
  }

  setAtmosphere(active: boolean): void {
    this.atmosphereActive.set(active);
  }

  onFeaturedFocusOut(event: FocusEvent): void {
    const container = event.currentTarget as HTMLElement | null;
    const next = event.relatedTarget as Node | null;
    if (!container || !next || !container.contains(next)) {
      this.atmosphereActive.set(false);
    }
  }

  markImageFailed(url: string): void {
    this.failedProjectImages.update((set) => {
      const next = new Set(set);
      next.add(url);
      return next;
    });
  }

  projectThumb(url: string | undefined): string | null {
    if (!url || this.failedProjectImages().has(url)) return null;
    return cloudinaryUrl(url, 400);
  }

  projectMonogram(name: string): string {
    return (
      name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? '')
        .join('') || 'AA'
    );
  }

  isDarkLogo(name: string): boolean {
    return DARK_LOGOS.has(name.toLowerCase());
  }

  private pulseBackground(): void {
    this.document.defaultView?.dispatchEvent(new CustomEvent('menu-step'));
  }

  private pillar(names: string[], offset: number): Pillar {
    const tech = names.map((n) => this.techService.getTechnology(n)!).filter(Boolean);
    const radius =
      tech.length <= 1
        ? 0
        : tech.length === 2
          ? 76
          : Math.max(92, Math.round(64 / Math.sin(Math.PI / tech.length)));
    return { tech, radius, offset };
  }
}
