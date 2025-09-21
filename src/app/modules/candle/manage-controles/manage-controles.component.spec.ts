import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageControlesComponent } from './manage-controles.component';

describe('ManageControlesComponent', () => {
  let component: ManageControlesComponent;
  let fixture: ComponentFixture<ManageControlesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageControlesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageControlesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
