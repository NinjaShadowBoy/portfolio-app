import { Component, ElementRef, LOCALE_ID, computed, inject, signal, viewChild } from '@angular/core';
import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectDataService } from '../../core/services/project-data.service';
import { Project, ProjectFilters } from '../../core/interfaces/project.interface';
import { cloudinaryUrl } from '../../core/utils/cloudinary';
import { projectText } from '../../core/utils/project-locale';
import { paperForProject } from '../articles/publications';
import { ProjectCardComponent } from '../../shared/ui/project-card/project-card.component';
import { CarouselComponent } from '../../shared/ui/carousel/carousel.component';
import { TechTagsComponent } from '../../shared/ui/tech-tags/tech-tags.component';
import { ProjectLinksComponent, presentLink } from '../../shared/ui/project-links/project-links.component';
import { DARK_LOGOS, TECH_CATEGORIES, TechCategory, TechnologiesService } from '../../core/services/technologies.service';
import { UiVersionService } from '../../core/services/ui-version.service';

/** Technologies shown before "More", the most used first; selected ones always show. */
const VISIBLE_TECH = 10;

const CATEGORY_LABELS: Record<TechCategory, string> = {
  languages: $localize`:Projects tech group languages@@projectsTechGroupLanguages:Languages`,
  frontend: $localize`:Projects tech group frontend@@projectsTechGroupFrontend:Frontend & mobile`,
  backend: $localize`:Projects tech group backend@@projectsTechGroupBackend:Backend`,
  data: $localize`:Projects tech group data and AI@@projectsTechGroupData:Data & AI`,
  infra: $localize`:Projects tech group infrastructure@@projectsTechGroupInfra:Infrastructure`,
  services: $localize`:Projects tech group services@@projectsTechGroupServices:Services`,
  other: $localize`:Projects tech group other@@projectsTechGroupOther:Other`,
};

/** Filterable projects catalog with a store-style top gallery showcase. Filter state lives in {@link ProjectDataService}. */
@Component({
  selector: 'app-projects',
  imports: [
    ProjectCardComponent,
    CarouselComponent,
    TechTagsComponent,
    ProjectLinksComponent,
    RouterLink,
    NgTemplateOutlet,
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
  host: {
    '[class.ui-console]': 'uiVersion.isConsole()',
    '[class.ui-classic]': 'uiVersion.isClassic()',
  },
})
export class ProjectsComponent {
  private readonly projectService = inject(ProjectDataService);
  private readonly techService = inject(TechnologiesService);
  private readonly locale = inject(LOCALE_ID);
  private readonly document = inject(DOCUMENT);
  readonly uiVersion = inject(UiVersionService);
  private readonly showcaseRef = viewChild<ElementRef<HTMLElement>>('showcaseEl');

  readonly projects = this.projectService.filteredProjects;
  readonly totalProjects = this.projectService.projects;
  readonly filters = this.projectService.filters;
  readonly isLoading = this.projectService.isLoading;

  readonly showAllTech = signal(false);
  readonly activeProject = signal<Project | null>(null);
  private readonly hoveredProject = signal<Project | null>(null);
  private readonly showcasePhoto = signal<string | null>(null);

  /** Currently showcased project at the top of the page, falling back to the first visible project. */
  readonly showcaseProject = computed<Project | null>(() => {
    const visible = this.projects();
    const active = this.activeProject();
    return (active && visible.includes(active) ? active : visible[0]) ?? null;
  });

  readonly showcaseCopy = computed(() => {
    const project = this.showcaseProject();
    return project ? projectText(project, this.locale) : { description: '', period: null };
  });

  readonly showcasePaper = computed(() => {
    const project = this.showcaseProject();
    return project ? paperForProject(project.name) : null;
  });

  readonly showcaseHasLinks = computed(() => {
    const project = this.showcaseProject();
    if (!project) return false;
    return (
      presentLink(project.githubLink) !== null ||
      presentLink(project.demoLink) !== null ||
      this.showcasePaper() !== null
    );
  });

  readonly showcaseMonogram = computed(() => {
    const name = this.showcaseProject()?.name ?? '';
    return (
      name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? '')
        .join('') || 'AA'
    );
  });

  /** The hovered card cover or active showcase screenshot drives the atmospheric backdrop. */
  readonly backdropUrl = computed<string | null>(() => {
    const visible = this.projects();
    const hovered = this.hoveredProject();
    if (hovered && visible.includes(hovered)) {
      const hoverRaw = hovered.photoUrls[0];
      if (hoverRaw) return cloudinaryUrl(hoverRaw, 1200);
    }
    const project = this.showcaseProject();
    if (!project) return null;
    const chosen = this.showcasePhoto();
    const raw = chosen && project.photoUrls.includes(chosen) ? chosen : project.photoUrls[0];
    return raw ? cloudinaryUrl(raw, 1200) : null;
  });

  /** CSS custom property value; quotes are escaped so the URL stays inside the string. */
  readonly backdropImage = computed(() => {
    const url = this.backdropUrl();
    return url ? `url("${url.replace(/"/g, '\\"')}")` : 'none';
  });

  previewProject(project: Project | null): void {
    this.hoveredProject.set(project);
  }

  selectProject(project: Project, focusShowcase = false): void {
    const changed = this.activeProject()?.id !== project.id;
    this.activeProject.set(project);
    this.hoveredProject.set(null);
    if (changed) {
      this.showcasePhoto.set(project.photoUrls[0] ?? null);
    }
    if (focusShowcase) {
      this.document.defaultView?.dispatchEvent(new CustomEvent('menu-step'));
      const el = this.showcaseRef()?.nativeElement;
      const reduced = this.document.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }

  onShowcasePhotoChange(url: string | null): void {
    this.showcasePhoto.set(url);
  }

  /** Every technology with its project count, most used first. */
  readonly techOptions = computed(() => {
    const counts = new Map<string, number>();
    for (const project of this.totalProjects()) {
      for (const tech of project.technologies) counts.set(tech, (counts.get(tech) ?? 0) + 1);
    }
    const selected = new Set(this.filters().technologies);
    return [...counts]
      .sort(([a, ca], [b, cb]) => cb - ca || a.localeCompare(b))
      .map(([name, count], index) => ({
        name,
        count,
        logo: this.techService.getTechnology(name)?.logo,
        selected: selected.has(name),
        extra: index >= VISIBLE_TECH && !selected.has(name),
      }));
  });

  readonly visibleTech = computed(() => this.techOptions().filter((t) => !t.extra));
  readonly hiddenTechCount = computed(() => this.techOptions().length - this.visibleTech().length);

  /** The expanded list: every technology under its group, groups in a fixed order, empty ones dropped. */
  readonly techGroups = computed(() => {
    const options = this.techOptions();
    const byCategory = new Map<TechCategory, typeof options>();
    for (const tech of options) {
      const category = this.techService.getCategory(tech.name);
      byCategory.set(category, [...(byCategory.get(category) ?? []), tech]);
    }
    return [...TECH_CATEGORIES, 'other' as const]
      .filter((category) => byCategory.has(category))
      .map((category) => ({ category, label: CATEGORY_LABELS[category], techs: byCategory.get(category)! }));
  });

  readonly hasActiveFilters = computed(() => {
    const { searchTerm, technologies, featured } = this.filters();
    return searchTerm.trim() !== '' || technologies.length > 0 || featured;
  });

  readonly resultLabel = computed(() => {
    const shown = this.projects().length;
    const total = this.totalProjects().length;
    if (this.hasActiveFilters()) {
      return $localize`:@@projectsResultFiltered:Showing ${shown}:shown: of ${total}:total:`;
    }
    return total === 1
      ? $localize`:@@projectsResultOne:1 project`
      : $localize`:@@projectsResultAll:${total}:total: projects`;
  });

  updateFilters(filters: Partial<ProjectFilters>): void {
    this.projectService.updateFilters(filters);
  }

  /** Chips are independent toggles: any number can be on at once. */
  toggleTech(name: string): void {
    const current = this.filters().technologies;
    this.updateFilters({
      technologies: current.includes(name) ? current.filter((t) => t !== name) : [...current, name],
    });
  }

  /** Logos that fail to load fall back to the plain chip. */
  readonly failedLogos = signal<ReadonlySet<string>>(new Set());

  markLogoFailed(name: string): void {
    this.failedLogos.update((set) => new Set(set).add(name));
  }

  isDarkLogo(name: string): boolean {
    return DARK_LOGOS.has(name.toLowerCase());
  }

  resetFilters(): void {
    this.projectService.resetFilters();
  }
}
