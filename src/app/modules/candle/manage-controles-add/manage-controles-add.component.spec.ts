import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageControlesAddComponent } from './manage-controles-add.component';

describe('ManageControlesAddComponent', () => {
  let component: ManageControlesAddComponent;
  let fixture: ComponentFixture<ManageControlesAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageControlesAddComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageControlesAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
