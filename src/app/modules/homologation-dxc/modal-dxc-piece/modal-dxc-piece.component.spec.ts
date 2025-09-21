import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDxcPieceComponent } from './modal-dxc-piece.component';

describe('ModalDxcPieceComponent', () => {
  let component: ModalDxcPieceComponent;
  let fixture: ComponentFixture<ModalDxcPieceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModalDxcPieceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalDxcPieceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
