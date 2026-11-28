import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EbookReaderComponent } from './components/ebook-reader/ebook-reader.component';

const routes: Routes = [
  {path: 'capitulo/:id', component: EbookReaderComponent},
  {path: 'detalles/:id', component: EbookReaderComponent},
  { path: '', redirectTo: '/capitulo/1', pathMatch: 'full' },
  { path: '**', redirectTo: '/capitulo/1' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
