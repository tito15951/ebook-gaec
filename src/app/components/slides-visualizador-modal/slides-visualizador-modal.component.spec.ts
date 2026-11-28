import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlidesVisualizadorModalComponent } from './slides-visualizador-modal.component';

describe('SlidesVisualizadorModalComponent', () => {
  let component: SlidesVisualizadorModalComponent;
  let fixture: ComponentFixture<SlidesVisualizadorModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SlidesVisualizadorModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlidesVisualizadorModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
