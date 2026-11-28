import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Module, SubModule } from 'src/app/interfaces/modules.interface';
import { ModulesService } from 'src/app/services/modules.service';
import { SlidesVisualizadorComponent } from '../slides-visualizador/slides-visualizador.component';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { QuestionaryVisualizerComponent } from '../questionary-visualizer/questionary-visualizer.component';
import { SlidesVisualizadorModalComponent } from '../slides-visualizador-modal/slides-visualizador-modal.component';

@Component({
  selector: 'app-detalles',
  templateUrl: './detalles.component.html',
  styleUrls: ['./detalles.component.scss']
})
export class DetallesComponent implements OnInit {

  public idModule!: number;
  public subModule!: SubModule | undefined;
  public safeHtml!: SafeHtml;
  public showVideo = false;
  public toSubSubModule: boolean = false;
  private _subSubModuleToUpdate: SubModule | null = null;
  constructor(
    private _ar: ActivatedRoute,
    public _moduleService: ModulesService,
    private _dialog: MatDialog,
    private _sanitizerService: DomSanitizer,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.showVideo = false;
    this._ar.paramMap.subscribe(params => {
      this.idModule = Number(params.get('id'));
      this.showVideo = false;
      this.subModule = this._moduleService.getSubmoduleById(this.idModule)
      if (this.subModule?.text)
        this.safeHtml = this._sanitizerService.bypassSecurityTrustHtml(this.subModule?.text);
      setTimeout(() => {
        this.showVideo = true;
      }, 100);
    });
  }

  public updateModule(){
    this._moduleService.updateStatusSubmodule(this.idModule, true)
  }

  public isEnabledButton(index: number){
    if (index == 0)
      return true
    return this.subModule?.childrens![index - 1].finished

  }

  public showSlides(submodule: SubModule, index?: number | null){
    if (this.toSubSubModule)
      this._subSubModuleToUpdate = submodule;
    const dialogRef = this._dialog.open(SlidesVisualizadorModalComponent, {
      width: 'min(1000px, 96vw)',
      maxWidth: '96vw',
      data: submodule,
      //disableClose: true
    });

    dialogRef.componentInstance.onFinishSlides.subscribe({
      next: ((finished: boolean) => {
        if (finished)
          if (this.toSubSubModule && this._subSubModuleToUpdate && index != null)
            this._moduleService.updateSubSubModule(this.idModule, index, finished);
          else
            this._moduleService.updateStatusSubmodule(this.idModule, finished)
      })
    })
  }

  processFinishedVideo(finished: boolean){
    console.log('finished video', finished)
    if (finished)
      this._moduleService.updateStatusSubmodule(this.idModule, finished)
  }

  public showQuestionary(){
    const dialogRef = this._dialog.open(QuestionaryVisualizerComponent, {
      width: 'min(1100px, 96vw)',
      maxWidth: '96vw',
      data: this.subModule,
      maxHeight: '98vh',
      panelClass: 'reduced-padding-dialog'
      //disableClose: true
    });

    dialogRef.componentInstance.onFinishQuestionary.subscribe({
      next: ((results: any[]) => {
        if (results)
          {
            this._moduleService.updateStatusSubmodule(this.idModule, results[0])
            this._moduleService.updateCalification(this.idModule, results[1])
            this._moduleService.markAsTriedCuestionary(this.idModule)
          }
      })
    })
  }

}
