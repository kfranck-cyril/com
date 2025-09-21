import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargementDeFichiersComponent } from './chargement-de-fichiers.component';

describe('ChargementDeFichiersComponent', () => {
  let component: ChargementDeFichiersComponent;
  let fixture: ComponentFixture<ChargementDeFichiersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChargementDeFichiersComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChargementDeFichiersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
