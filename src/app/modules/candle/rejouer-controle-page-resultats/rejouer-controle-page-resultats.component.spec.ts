import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejouerControlePageResultatsComponent } from './rejouer-controle-page-resultats.component';

describe('RejouerControlePageResultatsComponent', () => {
  let component: RejouerControlePageResultatsComponent;
  let fixture: ComponentFixture<RejouerControlePageResultatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejouerControlePageResultatsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejouerControlePageResultatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
