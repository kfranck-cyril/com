import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RejouerControleComponent } from './rejouer-controle.component';

describe('RejouerControleComponent', () => {
  let component: RejouerControleComponent;
  let fixture: ComponentFixture<RejouerControleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RejouerControleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RejouerControleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
