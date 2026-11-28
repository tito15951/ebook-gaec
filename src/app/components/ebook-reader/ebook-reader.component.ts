import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';

import { ContentBlock, Module, SubModule } from '../../interfaces/modules.interface';
import { ModulesService } from '../../services/modules.service';
import { EbookPdfExportService } from '../../services/ebook-pdf-export.service';
import { QuestionaryVisualizerComponent } from '../questionary-visualizer/questionary-visualizer.component';
import { SlidesVisualizadorModalComponent } from '../slides-visualizador-modal/slides-visualizador-modal.component';

type ReaderMode = 'both' | 'text' | 'video';
type MediaKind = 'embed' | 'image' | 'audio' | 'activity' | 'placeholder';

@Component({
  selector: 'app-ebook-reader',
  templateUrl: './ebook-reader.component.html',
  styleUrls: ['./ebook-reader.component.scss']
})
export class EbookReaderComponent implements OnInit, OnDestroy {
  readonly modules: Module[];
  selectedModule?: Module;
  selectedSubmodule?: SubModule;
  selectedNestedChild?: SubModule;
  selectedItem?: Module | SubModule;
  safeText?: SafeHtml;
  safeMediaUrl?: SafeResourceUrl;

  readerMode: ReaderMode = 'both';
  mediaKind: MediaKind = 'placeholder';
  mediaSource = '';
  fontSize = 18;
  menuOpen = false;
  bookmarked = false;
  expandedModules = new Set<number>();
  pdfPanelOpen = false;
  pdfExporting = false;
  pdfExportStatus = '';
  pdfExportError = '';

  private readonly destroy$ = new Subject<void>();

  constructor(
    public moduleService: ModulesService,
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer,
    private dialog: MatDialog,
    private pdfExporter: EbookPdfExportService
  ) {
    this.modules = moduleService.getActualModules();
  }

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        const id = Number(params.get('id')) || 1;
        const isDetail = (this.route.snapshot.routeConfig?.path || '').startsWith('detalles');
        isDetail ? this.selectSubmodule(id) : this.selectModule(id);
        this.menuOpen = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  @HostListener('window:keydown', ['$event'])
  handleHiddenPdfShortcut(event: KeyboardEvent): void {
    if (!event.ctrlKey || !event.altKey || !event.shiftKey || event.key.toLowerCase() !== 'p') return;
    event.preventDefault();
    if (!this.pdfExporting) {
      this.pdfExportError = '';
      this.pdfExportStatus = 'El PDF incluirá todo el contenido disponible actualmente.';
      this.pdfPanelOpen = true;
    }
  }

  closePdfPanel(): void {
    if (!this.pdfExporting) this.pdfPanelOpen = false;
  }

  async generateCompletePdf(): Promise<void> {
    if (this.pdfExporting) return;
    this.pdfExporting = true;
    this.pdfExportError = '';

    try {
      await this.pdfExporter.export(this.modules, status => this.pdfExportStatus = status);
      this.pdfExportStatus = 'PDF generado y descargado correctamente.';
    } catch (error) {
      console.error('No fue posible generar el PDF completo', error);
      this.pdfExportError = 'No fue posible generar el PDF. Revise que las imágenes estén disponibles y vuelva a intentarlo.';
      this.pdfExportStatus = '';
    } finally {
      this.pdfExporting = false;
    }
  }

  private selectModule(id: number): void {
    const module = this.moduleService.getModuleById(id) || this.modules[0];
    this.selectedModule = module;
    this.selectedSubmodule = undefined;
    this.selectedNestedChild = undefined;
    this.selectedItem = module;
    this.expandedModules.add(module.id);
    this.prepareContent();
  }

  private selectSubmodule(id: number): void {
    const submodule = this.moduleService.getSubmoduleById(id);
    const parent = this.modules.find(module =>
      module.childrens.some(child => child.id === id)
    );

    if (!submodule || !parent) {
      this.router.navigate(['/capitulo', 1]);
      return;
    }

    this.selectedModule = parent;
    this.selectedSubmodule = submodule;
    this.selectedNestedChild = undefined;
    this.selectedItem = submodule;
    this.expandedModules.add(parent.id);
    this.prepareContent();
  }

  private prepareContent(): void {
    const text = this.selectedItem?.text || this.defaultText;
    this.safeText = this.sanitizer.bypassSecurityTrustHtml(text);
    this.mediaSource = this.resolveMediaSource();
    this.mediaKind = this.resolveMediaKind();
    this.safeMediaUrl = this.mediaKind === 'embed'
      ? this.sanitizer.bypassSecurityTrustResourceUrl(this.mediaSource)
      : undefined;
    this.bookmarked = localStorage.getItem(this.bookmarkStorageKey) === 'true';
  }

  private resolveMediaSource(): string {
    if (this.selectedNestedChild?.audio) {
      return this.normalizeAssetPath(this.selectedNestedChild.audio);
    }

    if (this.selectedNestedChild?.slides?.length) {
      return this.normalizeAssetPath(this.selectedNestedChild.slides[0]);
    }

    if (this.selectedSubmodule?.audio) {
      return this.normalizeAssetPath(this.selectedSubmodule.audio);
    }

    if (this.selectedSubmodule?.slides?.length) {
      return this.normalizeAssetPath(this.selectedSubmodule.slides[0]);
    }

    if (!this.selectedSubmodule && this.selectedModule?.videoUrl) {
      return this.selectedModule.videoUrl;
    }

    const image = this.selectedItem?.image
      || this.selectedModule?.imageSummary
      || this.selectedModule?.image;
    return this.normalizeAssetPath(image || '');
  }

  private resolveMediaKind(): MediaKind {
    if (this.selectedNestedChild?.audio) return 'audio';
    if (this.selectedNestedChild?.type === 'questionary') return 'activity';
    if (this.selectedSubmodule?.audio) return 'audio';
    if (this.selectedSubmodule?.type === 'questionary') return 'activity';
    if (!this.mediaSource) return 'placeholder';
    if (/youtube|youtu\.be|canva\.com|player\.|vimeo/i.test(this.mediaSource)) return 'embed';
    if (/\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i.test(this.mediaSource)) return 'image';
    return 'embed';
  }

  normalizeAssetPath(path: string): string {
    const assetIndex = path.replace(/\\/g, '/').indexOf('assets/');
    return assetIndex >= 0 ? path.replace(/\\/g, '/').slice(assetIndex) : path;
  }

  get title(): string {
    return this.selectedItem?.name || 'Guía de adaptación al entorno clínico';
  }

  get chapterLabel(): string {
    if (!this.selectedModule) return 'E-book';
    if (this.selectedModule.mainModule) return 'Presentación';
    if (this.selectedModule.isCertificate) return 'Cierre del e-book';
    return `Capítulo ${Math.max(1, this.selectedModule.id - 1)}`;
  }

  get lessonLabel(): string {
    if (!this.selectedSubmodule || !this.selectedModule) return 'Vista general';
    const index = this.selectedModule.childrens.findIndex(item => item.id === this.selectedSubmodule?.id);
    return `Lección ${index + 1} de ${this.selectedModule.childrens.length}`;
  }

  get readingTime(): number {
    const html = this.selectedItem?.text || this.defaultText;
    const words = html.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 190));
  }

  get defaultText(): string {
    if (this.selectedSubmodule?.type === 'questionary') {
      return '<p>Esta lección contiene una actividad de verificación. Revise los conceptos del capítulo y, cuando esté listo, inicie el cuestionario desde el panel multimedia.</p>';
    }
    return '<p>Este contenido se presenta principalmente en formato audiovisual. Utilice el panel multimedia y complete la lección para continuar con su recorrido.</p>';
  }

  get contentBlocks(): ContentBlock[] {
    return this.selectedItem?.contentBlocks || [];
  }

  safeBlockHtml(content = ''): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(content);
  }

  setReaderMode(mode: ReaderMode): void {
    this.readerMode = mode;
  }

  changeFontSize(amount: number): void {
    this.fontSize = Math.min(23, Math.max(15, this.fontSize + amount));
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  toggleModule(module: Module, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.expandedModules.has(module.id)
      ? this.expandedModules.delete(module.id)
      : this.expandedModules.add(module.id);
  }

  isExpanded(module: Module): boolean {
    return this.expandedModules.has(module.id);
  }

  isModuleActive(module: Module): boolean {
    return this.selectedModule?.id === module.id && !this.selectedSubmodule;
  }

  isSubmoduleActive(submodule: SubModule): boolean {
    return this.selectedSubmodule?.id === submodule.id;
  }

  isSubmoduleAvailable(submodule: SubModule): boolean {
    return this.moduleService.isPreviusSubmoduleFinished(submodule.id);
  }

  closeMenuIfAvailable(submodule: SubModule, event: Event): void {
    if (!this.isSubmoduleAvailable(submodule)) {
      event.preventDefault();
      return;
    }
    this.menuOpen = false;
  }

  moduleShortLabel(module: Module): string {
    if (module.mainModule) return 'Inicio';
    if (module.isCertificate) return 'Final';
    return String(Math.max(1, module.id - 1)).padStart(2, '0');
  }

  toggleBookmark(): void {
    this.bookmarked = !this.bookmarked;
    localStorage.setItem(this.bookmarkStorageKey, String(this.bookmarked));
  }

  private get bookmarkStorageKey(): string {
    const type = this.selectedSubmodule ? 'leccion' : 'capitulo';
    return `ebook-marcador-${type}-${this.selectedItem?.id || 0}`;
  }

  showQuestionary(): void {
    if (!this.selectedSubmodule) return;
    const dialogRef = this.dialog.open(QuestionaryVisualizerComponent, {
      width: 'min(1100px, 96vw)',
      maxWidth: '96vw',
      maxHeight: '96vh',
      data: this.selectedSubmodule,
      panelClass: 'reduced-padding-dialog'
    });

    dialogRef.componentInstance.onFinishQuestionary
      .pipe(takeUntil(this.destroy$))
      .subscribe(results => {
        if (!results) return;
        this.moduleService.updateStatusSubmodule(this.selectedSubmodule!.id, results[0]);
        this.moduleService.updateCalification(this.selectedSubmodule!.id, results[1]);
        this.moduleService.markAsTriedCuestionary(this.selectedSubmodule!.id);
      });
  }

  openSlides(): void {
    if (!this.selectedSubmodule) return;
    const dialogRef = this.dialog.open(SlidesVisualizadorModalComponent, {
      width: 'min(1100px, 96vw)',
      maxWidth: '96vw',
      maxHeight: '96vh',
      data: this.selectedSubmodule
    });

    dialogRef.componentInstance.onFinishSlides
      .pipe(takeUntil(this.destroy$))
      .subscribe(finished => {
        if (finished) this.markCurrentAsComplete();
      });
  }

  openNestedContent(child: SubModule, index: number): void {
    if (!this.selectedSubmodule || !this.isNestedAvailable(index)) return;

    if (child.type === 'questionary' || child.questionary?.length) {
      const dialogRef = this.dialog.open(QuestionaryVisualizerComponent, {
        width: 'min(1100px, 96vw)',
        maxWidth: '96vw',
        maxHeight: '96vh',
        data: child,
        panelClass: 'reduced-padding-dialog'
      });

      dialogRef.componentInstance.onFinishQuestionary
        .pipe(takeUntil(this.destroy$))
        .subscribe(results => {
          if (!results || !this.selectedSubmodule) return;
          child.actualCalification = results[1];
          child.cuestionaryTried = true;
          this.moduleService.updateSubSubModule(this.selectedSubmodule.id, index, results[0]);
        });
      return;
    }

    const dialogRef = this.dialog.open(SlidesVisualizadorModalComponent, {
      width: 'min(1100px, 96vw)',
      maxWidth: '96vw',
      maxHeight: '96vh',
      data: child
    });

    dialogRef.componentInstance.onFinishSlides
      .pipe(takeUntil(this.destroy$))
      .subscribe(finished => {
        if (finished && this.selectedSubmodule) {
          this.moduleService.updateSubSubModule(this.selectedSubmodule.id, index, true);
        }
      });
  }

  openNestedFromIndex(parent: SubModule, child: SubModule, index: number, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (!this.isSubmoduleAvailable(parent) || !this.isNestedChildAvailable(parent, index)) return;

    this.selectedModule = this.modules.find(module => module.childrens.includes(parent));
    this.selectedSubmodule = parent;
    this.selectedNestedChild = child;
    this.selectedItem = child;
    this.prepareContent();
    this.menuOpen = false;
  }

  isNestedChildAvailable(parent: SubModule, index: number): boolean {
    if (!this.isSubmoduleAvailable(parent) || index === 0) return this.isSubmoduleAvailable(parent);
    return !!parent.childrens?.[index - 1]?.finished;
  }

  isNestedAvailable(index: number): boolean {
    if (index === 0) return true;
    return !!this.selectedSubmodule?.childrens?.[index - 1]?.finished;
  }

  markCurrentAsComplete(): void {
    if (!this.selectedSubmodule) return;
    this.moduleService.updateStatusSubmodule(this.selectedSubmodule.id, true);
  }

  get progress(): number {
    return this.moduleService.getProgress();
  }

  goAdjacent(direction: -1 | 1): void {
    const target = this.getAdjacentItem(direction);
    if (!target) return;
    this.navigateToItem(target);
  }

  hasAdjacent(direction: -1 | 1): boolean {
    return !!this.getAdjacentItem(direction);
  }

  private getAdjacentItem(direction: -1 | 1): Module | SubModule | undefined {
    const items: Array<Module | SubModule> = [];
    this.modules.forEach(module => items.push(module, ...module.childrens));
    const index = items.findIndex(item => item === this.selectedItem);
    const target = items[index + direction];
    if (!target) return undefined;

    if (!('titleNavbar' in target) && !this.isSubmoduleAvailable(target)) {
      return undefined;
    }
    return target;
  }

  private navigateToItem(item: Module | SubModule): void {
    if ('titleNavbar' in item) {
      this.router.navigate(['/capitulo', item.id]);
      return;
    }
    this.router.navigate(['/detalles', item.id]);
  }
}
