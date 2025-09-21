import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejouerControleResultatsTestsComponent } from './rejouer-controle-resultats-tests.component';

describe('RejouerControleResultatsTestsComponent', () => {
  let component: RejouerControleResultatsTestsComponent;
  let fixture: ComponentFixture<RejouerControleResultatsTestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejouerControleResultatsTestsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejouerControleResultatsTestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
