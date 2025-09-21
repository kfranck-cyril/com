import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageControlesListComponent } from './manage-controles-list.component';

describe('ManageControlesListComponent', () => {
  let component: ManageControlesListComponent;
  let fixture: ComponentFixture<ManageControlesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageControlesListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageControlesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
