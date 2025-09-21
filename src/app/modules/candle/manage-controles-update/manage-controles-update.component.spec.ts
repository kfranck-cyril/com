import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageControlesUpdateComponent } from './manage-controles-update.component';

describe('ManageControlesUpdateComponent', () => {
  let component: ManageControlesUpdateComponent;
  let fixture: ComponentFixture<ManageControlesUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageControlesUpdateComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageControlesUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
