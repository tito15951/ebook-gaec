import { AfterViewInit, Component, NgZone, OnInit, OnDestroy } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Module } from 'src/app/interfaces/modules.interface';
import { ModulesService } from 'src/app/services/modules.service';

@Component({
  selector: 'app-module-visualizer',
  templateUrl: './module-visualizer.component.html',
  styleUrls: ['./module-visualizer.component.scss']
})
export class ModuleVisualizerComponent implements OnInit, AfterViewInit, OnDestroy {
  public idModule!: number;
  player: any;
  videoEnded = false;

  public module!: Module | undefined;
  public safeHtml!: SafeHtml;

  public allModules: Module[] = []
  private destroy$ = new Subject<void>();

  constructor(
    private _ar: ActivatedRoute,
    public moduleService: ModulesService,
    private _sanitizerService: DomSanitizer,
    private ngZone: NgZone
  ) { }

    public showDownloadButton(): boolean {
      return this.moduleService.isPreviusModuleFinished(this.module?.id || 0)
    }

  public getModulesToShow(){
    return this.allModules.filter(m => !m.mainModule && !m.isCertificate)
  }
  ngOnInit(): void {
    this._ar.paramMap.pipe(takeUntil(this.destroy$)).subscribe(params => {
      this.destroyPlayer();
      this.videoEnded = false;
      this.idModule = Number(params.get('id'));
      this.module = this.moduleService.getModuleById(this.idModule)
      if (this.module?.text)
        this.safeHtml = this._sanitizerService.bypassSecurityTrustHtml(this.module?.text);

      if (this.module?.mainModule)
        this.allModules = this.moduleService.getActualModules()

      // Inicializar el reproductor de YouTube después de cargar el capítulo
      setTimeout(() => {
        this.initYouTubePlayer();
      }, 100);
    });
  }


  ngAfterViewInit() {
    // Solo inicialización adicional si es necesaria
  }

   initYouTubePlayer() {
    if (this.module?.videoUrl) {
      if (!window['YT']) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
      window['onYouTubeIframeAPIReady'] = () => this.createPlayer();
      if (window['YT'] && window['YT'].Player) {
        this.createPlayer();
      }
    }
  }

  createPlayer() {
    setTimeout(() => {
      const playerDiv = document.getElementById('youtube-player');
      if (playerDiv) {
        // Limpiar contenido previo si existe
        playerDiv.innerHTML = '';
        this.player = new window['YT'].Player('youtube-player', {
          height: '100%',
          width: '100%',
          videoId: this.getYouTubeId(this.module?.videoUrl ?? ''),
          events: {
            'onStateChange': (event: any) => this.onPlayerStateChange(event)
          },
          playerVars: {
          rel: 0,               // evita sugerencias de otros canales
          modestbranding: 1,    // reduce marca de Youtube
          controls: 1
        }
        });
      }
    }, 0);
  }

  public sanitizeText(text: string): SafeHtml {
    return this._sanitizerService.bypassSecurityTrustHtml(text)
  }

  onPlayerStateChange(event: any) {
    if (event.data === 0) {
      this.ngZone.run(() => {
        this.videoEnded = true;
        this.moduleService.updateStatusSubmodule(this.idModule, true)
      });
    }
  }

  getYouTubeId(url: string): string | null {
    const regex = /(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  }

  private destroyPlayer() {
    if (this.player) {
      try {
        this.player.destroy();
      } catch (e) {
        console.error('Error destroying player:', e);
      }
      this.player = null;
    }
  }

  ngOnDestroy() {
    this.destroyPlayer();
    this.destroy$.next();
    this.destroy$.complete();
  }

}
