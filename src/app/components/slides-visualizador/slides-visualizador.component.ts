import { Component, ElementRef, EventEmitter, Input, NgZone, OnInit, Output, ViewChild } from '@angular/core';
import { SubModule } from 'src/app/interfaces/modules.interface';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ModulesService } from 'src/app/services/modules.service';

declare global {
  interface Window { onYouTubeIframeAPIReady: any; YT: any; }
}

@Component({
  selector: 'app-slides-visualizador',
  templateUrl: './slides-visualizador.component.html',
  styleUrls: ['./slides-visualizador.component.scss']
})
export class SlidesVisualizadorComponent implements OnInit {

  @Input() subModule!: SubModule;
  public srcImage: string = '';
  public isImagLoading: boolean = true;
  public showFinish: boolean = false;
  public url: SafeResourceUrl | undefined;
  
  player: any;
  videoEnded = false;

  @ViewChild('miIframe') iframe!: ElementRef;
  @Output() onFinishSlides: EventEmitter<boolean> = new EventEmitter<boolean>()
  constructor(
    public _moduleService: ModulesService,
    private _sanitizerService: DomSanitizer,
    private ngZone: NgZone
  ) { 
  }

  ngAfterViewInit() {
    this.initYouTubePlayer();
  }

  ngOnDestroy() {
    if (this.player) {
      this.player.destroy();
    }
  }
   initYouTubePlayer() {
    if (this.srcImage && this.srcImage.includes('youtube')) {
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
      if (document.getElementById('youtube-player')) {
        this.player = new window['YT'].Player('youtube-player', {
          height: '100%',
          width: '100%',
          videoId: this.getYouTubeId(this.srcImage),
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

  onPlayerStateChange(event: any) {
    if (event.data === 0) {
      this.ngZone.run(() => {
        this.videoEnded = true;
        this.onFinishSlides.emit(true)
        this.showFinish = true; // Si quieres mostrar el botón "Finalizar"
      });
    }
  }

  getYouTubeId(url: string): string | null {
  const regex = /(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regex);
  console.log(match ? match[1] : null);
  return match ? match[1] : null;
}

  imageLoad(): void {
    if (this.subModule.timeLoading)
      setTimeout(() => {
        this.isImagLoading = false;
      }, this.subModule.timeLoading * 1000);
    else
      this.isImagLoading = false;
    
  }
  ngOnInit(): void {
    if (this.subModule && this.subModule?.slides && this.subModule?.slides?.length > 0)
    {
      this.srcImage = this.subModule?.slides[0]
      if (!(this.srcImage.includes('.PNG') || this.srcImage.includes('.JPG')))
        this.url = this._sanitizerService.bypassSecurityTrustResourceUrl(this.srcImage)
      if (this.srcImage.includes('youtube'))
      {
        this.url = this._sanitizerService.bypassSecurityTrustResourceUrl(this.srcImage)
        this.isImagLoading = false;
      }
      if (this.subModule.timeFinished)
        setTimeout(() => {
          if(!(this.srcImage.includes('.PNG') || this.srcImage.includes('.JPG') || this.srcImage.includes('youtube')) )
            this.showFinish = true
        }, this.subModule.timeFinished * 1000);
      else
        this.showFinish = true
    }
  }

  sanityzeUrl(url: string){
    return this._sanitizerService.bypassSecurityTrustResourceUrl(url)
  }

  finishSlides(): void {
    this.onFinishSlides.emit(true)
  }

}
