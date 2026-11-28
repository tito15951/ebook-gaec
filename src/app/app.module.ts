import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ModuleVisualizerComponent } from './components/module-visualizer/module-visualizer.component';
import { DetallesComponent } from './components/detalles/detalles.component';
import { SlidesVisualizadorComponent } from './components/slides-visualizador/slides-visualizador.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { QuestionaryVisualizerComponent } from './components/questionary-visualizer/questionary-visualizer.component';
import { FormsModule } from '@angular/forms';
import { AudioReproducerComponent } from './components/audio-reproducer/audio-reproducer.component';
import { DragDropComponent } from './components/drag-drop/drag-drop.component';
import { SlidesVisualizadorModalComponent } from './components/slides-visualizador-modal/slides-visualizador-modal.component';
import { CertificateComponent } from './components/certificate/certificate.component';
import { EbookReaderComponent } from './components/ebook-reader/ebook-reader.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ModuleVisualizerComponent,
    DetallesComponent,
    SlidesVisualizadorComponent,
    QuestionaryVisualizerComponent,
    AudioReproducerComponent,
    DragDropComponent,
    SlidesVisualizadorModalComponent,
    CertificateComponent,
    EbookReaderComponent
  ],
  imports: [
    MatDialogModule,
    BrowserModule,
    AppRoutingModule,
    MatTooltipModule,
    BrowserAnimationsModule,
    FormsModule,
    MatProgressBarModule,
    MatProgressSpinnerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
